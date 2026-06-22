//! Geo-Wars type script — entry point for on-chain deployment.
//!
//! When a player conquers territory, they spend a **typed input cell** whose
//! `data` holds [`TerritoryData`] and create a matching **typed output cell**
//! with updated state. This program validates that transition.
//!
//! Build for CKB VM:
//!   `make -C contracts/geo-wars-contract build`
//!
//! Run host unit tests (encode/decode, integration via `tests/` crate):
//!   `make test`

#![cfg_attr(not(any(feature = "library", test)), no_std)]
#![cfg_attr(not(test), no_main)]

#[cfg(any(feature = "library", test))]
extern crate alloc;

mod errors;
mod types;
mod validate;

pub use errors::Error;
pub use types::{conquest_payment, TerritoryData, TERRITORY_DATA_LEN};
pub use validate::validate_conquest;

#[cfg(not(any(feature = "library", test)))]
ckb_std::entry!(program_entry);

#[cfg(not(any(feature = "library", test)))]
ckb_std::default_alloc!(16384, 1258306, 64);

/// Called by the CKB VM when this type script runs.
///
/// Return `0` if the transaction is valid; otherwise return a negative error
/// code (see [`Error`]).
pub fn program_entry() -> i8 {
    ckb_std::debug!("Geo-Wars: validate conquest");

    match validate_conquest() {
        Ok(()) => {
            ckb_std::debug!("Geo-Wars: conquest OK");
            0
        }
        Err(err) => {
            let code = err as i8;
            ckb_std::debug!("Geo-Wars: conquest failed, code {}", code);
            code
        }
    }
}
