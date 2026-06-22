//! Error codes returned by the Geo-Wars type script.
//!
//! CKB convention: return `0` on success, a **negative** error code on failure.
//! We use small positive integers internally and cast to `i8` in `program_entry`.

/// All validation failures for a conquest transaction.
#[derive(Copy, Clone, Debug, PartialEq, Eq)]
#[repr(i8)]
pub enum Error {
    /// `load_cell_data` / `load_script` failed (bad index, missing cell, etc.)
    CkbSys = 1,
    /// Cell `data` field is shorter than [`crate::types::TERRITORY_DATA_LEN`].
    DataTooShort = 2,
    /// Bytes in `data` could not be parsed (wrong version tag, etc.)
    InvalidData = 3,
    /// Output `price` must equal input `price × 1.20` (integer math: price + price/5).
    InvalidPriceMarkup = 4,
    /// After a conquest the owner lock hash must change (same owner = not a conquest).
    OwnerUnchanged = 5,
    /// Conquered territory must have a real owner (not the unclaimed sentinel).
    InvalidNewOwner = 6,
    /// Conqueror must set a home nation id (0 = unassigned).
    InvalidNation = 7,
    /// Territory output cell must hold at least the CKB network minimum capacity.
    InsufficientCapacity = 8,
}

impl From<ckb_std::error::SysError> for Error {
    fn from(_err: ckb_std::error::SysError) -> Self {
        // Collapse all low-level CKB errors into one code for now.
        Error::CkbSys
    }
}
