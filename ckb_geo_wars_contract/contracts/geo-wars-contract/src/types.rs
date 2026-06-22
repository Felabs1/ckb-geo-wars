//! Territory cell payload — shared between chain and client.
//!
//! ## Why manual bytes instead of `#[repr(C)]`?
//!
//! Rust may insert **padding** between struct fields. Two different compilers
//! (or `repr(C)` on different targets) can disagree on layout. We instead
//! define an explicit, fixed layout so the React client and this script
//! always agree.
//!
//! ## Layout (48 bytes total, little-endian)
//!
//! ```text
//! | offset | size | field      | description                              |
//! |--------|------|------------|------------------------------------------|
//! | 0      | 4    | version    | Must be 1 for v1                         |
//! | 4      | 32   | owner_id   | Blake2b lock-hash of owner; 0 = unclaimed|
//! | 36     | 4    | nation_id  | Home nation index; 0 = none              |
//! | 40     | 8    | price      | Listed price in **shannons** (see below) |
//! ```
//!
//! ## Price units
//!
//! CKB amounts on-chain are in **shannons** (1 CKB = 100_000_000 shannons).
//! The client `economy.ts` uses fractional dollars for the demo UI; when you
//! wire the client to chain, convert CKB ↔ shannons and write this field.

/// Current schema version — bump when the byte layout changes.
pub const TERRITORY_VERSION: u32 = 1;

/// Total byte length of a territory `cell_data` payload.
pub const TERRITORY_DATA_LEN: usize = 48;

/// CKB minimum occupied capacity for any live cell (~61 CKB).
pub const MIN_CELL_CAPACITY: u64 = 61_000_000_000;

/// 32 zero bytes — territory has no owner yet (unclaimed on the map).
pub const UNCLAIMED_OWNER: [u8; 32] = [0u8; 32];

/// On-chain territory state stored in a cell's `data` field.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct TerritoryData {
    pub owner_id: [u8; 32],
    pub nation_id: u32,
    /// Listed price in shannons; next buyer pays `conquest_payment(price)`.
    pub price: u64,
}

impl TerritoryData {
    /// Unclaimed tile at the base price (matches client `BASE_PRICE` conceptually).
    pub fn unclaimed(base_price_shannons: u64) -> Self {
        Self {
            owner_id: UNCLAIMED_OWNER,
            nation_id: 0,
            price: base_price_shannons,
        }
    }

    pub fn is_unclaimed(&self) -> bool {
        self.owner_id == UNCLAIMED_OWNER
    }

    /// Serialize to the canonical 48-byte cell payload.
    pub fn encode(&self) -> [u8; TERRITORY_DATA_LEN] {
        let mut out = [0u8; TERRITORY_DATA_LEN];
        out[0..4].copy_from_slice(&TERRITORY_VERSION.to_le_bytes());
        out[4..36].copy_from_slice(&self.owner_id);
        out[36..40].copy_from_slice(&self.nation_id.to_le_bytes());
        out[40..48].copy_from_slice(&self.price.to_le_bytes());
        out
    }

    /// Parse cell bytes; returns `None` if version or length is wrong.
    pub fn decode(bytes: &[u8]) -> Option<Self> {
        if bytes.len() < TERRITORY_DATA_LEN {
            return None;
        }
        let version = u32::from_le_bytes(bytes[0..4].try_into().ok()?);
        if version != TERRITORY_VERSION {
            return None;
        }
        let mut owner_id = [0u8; 32];
        owner_id.copy_from_slice(&bytes[4..36]);
        let nation_id = u32::from_le_bytes(bytes[36..40].try_into().ok()?);
        let price = u64::from_le_bytes(bytes[40..48].try_into().ok()?);
        Some(Self {
            owner_id,
            nation_id,
            price,
        })
    }
}

/// Buyer payment for conquest — mirrors client `conquestPayment`: `listed × 1.20`.
///
/// Uses integer math: `price + price / 5` (20% markup), same as your original
/// `main.rs` and `economy.ts` `MULTIPLIER = 1.2`.
pub fn conquest_payment(listed_price_shannons: u64) -> u64 {
    listed_price_shannons + listed_price_shannons / 5
}

#[cfg(test)]
mod tests {
    use super::*;

    /// **Serialization round-trip** — encode then decode must return identical data.
    ///
    /// Verifies the 48-byte layout in `TerritoryData::encode` / `decode` does not
    /// corrupt owner, nation, or price (catches padding/offset bugs early).
    #[test]
    fn roundtrip_encode_decode() {
        let td = TerritoryData {
            owner_id: [7u8; 32],
            nation_id: 42,
            price: 5_000_000,
        };
        let bytes = td.encode();
        let parsed = TerritoryData::decode(&bytes).expect("decode");
        assert_eq!(parsed, td);
    }

    /// **Payment math** — `conquest_payment` must match client `listed × 1.20`.
    ///
    /// Examples: 100 → 120, 5_000_000 → 6_000_000 (integer division, no floats).
    #[test]
    fn conquest_payment_matches_20_percent_markup() {
        assert_eq!(conquest_payment(100), 120);
        assert_eq!(conquest_payment(5_000_000), 6_000_000);
    }
}
