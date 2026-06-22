//! Geo-Wars on-chain type script.
//!
//! Validates territory conquest: input cell state → output cell state must
//! follow game rules (20% markup, owner transfer, nation set).
//!
//! ## Build
//!
//! ```bash
//! make -C ckb_geo_wars_contract build
//! ```
//!
//! ## Test
//!
//! ```bash
//! make -C ckb_geo_wars_contract test
//! ```
//!
//! ## Cell data layout
//!
//! See `src/types.rs` for the 48-byte `TerritoryData` format used in cell `data`.

[package]
name = "geo-wars-contract"
version = "0.1.0"
edition = "2021"

[dependencies]
ckb-std = "1.1"

[features]
library = []
native-simulator = ["library", "ckb-std/native-simulator"]

[lib]
crate-type = ["cdylib", "rlib"]

[[bin]]
name = "geo-wars-contract"
path = "src/main.rs"
test = true
