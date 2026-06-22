//! Conquest validation — the rules enforced by the type script.
//!
//! Two transaction shapes:
//!
//! 1. **Genesis mint** ("Register on chain") — input[0] is a CKB fee cell (no territory
//!    data). Only the typed output is validated as a new unclaimed tile.
//! 2. **Conquest** — input[0] holds valid territory data; output is the next state.

use ckb_std::{
    ckb_constants::Source,
    debug,
    high_level::{load_cell_capacity, load_cell_data, load_script},
};

use crate::errors::Error;
use crate::types::{conquest_payment, TerritoryData, MIN_CELL_CAPACITY, TERRITORY_DATA_LEN};

struct TerritoryIndices {
    input: usize,
    output: usize,
}

fn territory_indices_from_script_args() -> Result<TerritoryIndices, Error> {
    let script = load_script()?;
    let args_mol = script.args();
    let args = args_mol.as_reader().raw_data();

    let input = if args.len() >= 1 { args[0] as usize } else { 0 };
    let output = if args.len() >= 2 { args[1] as usize } else { 0 };

    debug!(
        "Geo-Wars: validating territory input[{}] -> output[{}]",
        input, output
    );

    Ok(TerritoryIndices { input, output })
}

fn load_territory_data(index: usize, source: Source) -> Result<TerritoryData, Error> {
    let raw = load_cell_data(index, source)?;
    if raw.len() < TERRITORY_DATA_LEN {
        debug!(
            "Territory data too short: {} bytes (need {})",
            raw.len(),
            TERRITORY_DATA_LEN
        );
        return Err(Error::DataTooShort);
    }
    TerritoryData::decode(&raw).ok_or(Error::InvalidData)
}

fn validate_genesis_mint(output_index: usize) -> Result<(), Error> {
    debug!("Geo-Wars: genesis mint");

    let new_state = load_territory_data(output_index, Source::Output)?;

    if !new_state.is_unclaimed() {
        return Err(Error::InvalidNewOwner);
    }
    if new_state.nation_id != 0 {
        return Err(Error::InvalidNation);
    }
    if new_state.price == 0 {
        return Err(Error::InvalidData);
    }

    let output_capacity = load_cell_capacity(output_index, Source::Output)?;
    if output_capacity < MIN_CELL_CAPACITY {
        return Err(Error::InsufficientCapacity);
    }

    debug!("Geo-Wars: genesis mint OK");
    Ok(())
}

fn validate_conquest_transition(idx: TerritoryIndices) -> Result<(), Error> {
    let old_state = load_territory_data(idx.input, Source::Input)?;
    let new_state = load_territory_data(idx.output, Source::Output)?;

    let expected_price = conquest_payment(old_state.price);
    if new_state.price != expected_price {
        return Err(Error::InvalidPriceMarkup);
    }

    if new_state.owner_id == old_state.owner_id && !old_state.is_unclaimed() {
        return Err(Error::OwnerUnchanged);
    }

    if new_state.is_unclaimed() {
        return Err(Error::InvalidNewOwner);
    }

    if new_state.nation_id == 0 {
        return Err(Error::InvalidNation);
    }

    let output_capacity = load_cell_capacity(idx.output, Source::Output)?;
    if output_capacity < MIN_CELL_CAPACITY {
        return Err(Error::InsufficientCapacity);
    }

    Ok(())
}

pub fn validate_conquest() -> Result<(), Error> {
    let idx = territory_indices_from_script_args()?;

    match load_territory_data(idx.input, Source::Input) {
        Ok(_) => validate_conquest_transition(idx),
        Err(Error::DataTooShort) | Err(Error::InvalidData) => validate_genesis_mint(idx.output),
        Err(e) => Err(e),
    }
}
