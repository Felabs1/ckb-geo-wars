//! Integration tests for the Geo-Wars type script.
//!
//! These build real CKB transactions and run them through the RISC-V contract
//! in the test VM — the same validation path as testnet.

use ckb_testtool::ckb_types::{bytes::Bytes, core::TransactionBuilder, packed::*, prelude::*};
use ckb_testtool::builtin::ALWAYS_SUCCESS;
use ckb_testtool::context::Context;

/// Minimum cell capacity on CKB (~61 CKB).
const MIN_CAPACITY: u64 = 61_000_000_000;

const TERRITORY_VERSION: u32 = 1;

/// Build the 48-byte territory payload (must match `contracts/.../types.rs`).
fn encode_territory(owner_id: [u8; 32], nation_id: u32, price: u64) -> Bytes {
    let mut out = [0u8; 48];
    out[0..4].copy_from_slice(&TERRITORY_VERSION.to_le_bytes());
    out[4..36].copy_from_slice(&owner_id);
    out[36..40].copy_from_slice(&nation_id.to_le_bytes());
    out[40..48].copy_from_slice(&price.to_le_bytes());
    Bytes::from(out.to_vec())
}

/// Mirror of on-chain `conquest_payment`: listed price × 1.20 (integer: price + price/5).
fn conquest_payment(listed: u64) -> u64 {
    listed + listed / 5
}

/// Simulate **Register on chain** — CKB input (no type) + unclaimed territory output.
fn run_genesis_mint_test(
    output_data: Bytes,
    script_args: Vec<u8>,
) -> Result<u64, ckb_testtool::ckb_error::Error> {
    let mut context = Context::default();
    let script_out_point = context.deploy_cell_by_name("geo-wars-contract");

    let type_script = context
        .build_script(&script_out_point, Bytes::from(script_args))
        .expect("type script");

    let always_success_out_point = context.deploy_cell(ALWAYS_SUCCESS.clone());
    let always_success_lock = context
        .build_script(&always_success_out_point, Bytes::new())
        .expect("always success lock");

    let ckb_input_out_point = context.create_cell(
        CellOutput::new_builder()
            .capacity(MIN_CAPACITY)
            .lock(always_success_lock.clone())
            .build(),
        Bytes::new(),
    );

    let ckb_input = CellInput::new_builder()
        .previous_output(ckb_input_out_point)
        .build();

    let output = CellOutput::new_builder()
        .capacity(MIN_CAPACITY)
        .lock(always_success_lock)
        .type_(Some(type_script).pack())
        .build();

    let tx = TransactionBuilder::default()
        .input(ckb_input)
        .output(output)
        .output_data(output_data.pack())
        .build();

    let tx = context.complete_tx(tx);
    context.verify_tx(&tx, 10_000_000)
}

/// **Genesis mint** — client registers an unclaimed territory on-chain.
#[test]
fn test_valid_genesis_mint() {
    let data = encode_territory([0u8; 32], 0, 5_000_000);
    let cycles = run_genesis_mint_test(data, vec![0, 0]).expect("genesis mint");
    println!("genesis mint cycles: {}", cycles);
}

/// **Reject genesis mint** with a pre-owned territory payload.
#[test]
fn test_genesis_mint_must_be_unclaimed() {
    let mut owner = [0u8; 32];
    owner[0] = 0xAB;
    let data = encode_territory(owner, 0, 5_000_000);
    let result = run_genesis_mint_test(data, vec![0, 0]);
    assert!(result.is_err(), "owned genesis must fail");
}

/// Deploy the contract and simulate a conquest transaction in the CKB test VM.
///
/// **How it works:**
/// 1. Deploy `geo-wars-contract` from `build/release/`
/// 2. Create an **input** territory cell with `old_data` (current map state)
/// 3. Create an **output** territory cell with `new_data` (state after conquest)
/// 4. Both cells use our contract as their **type script** (so validation runs)
/// 5. `verify_tx` executes the RISC-V script — same as on testnet
///
/// **Script args** `[input_idx, output_idx]` tell the contract which cells hold
/// territory data (defaults to `[0, 0]` when omitted).
fn run_conquest_test(
    old_data: Bytes,
    new_data: Bytes,
    script_args: Vec<u8>,
) -> Result<u64, ckb_testtool::ckb_error::Error> {
    let mut context = Context::default();
    let script_out_point = context.deploy_cell_by_name("geo-wars-contract");

    let type_script = context
        .build_script(&script_out_point, Bytes::from(script_args))
        .expect("type script");

    // Dummy lock — in production this is the buyer's JoyID / CKB lock
    let lock = context
        .build_script(&script_out_point, Bytes::new())
        .expect("lock");

    let input_out_point = context.create_cell(
        CellOutput::new_builder()
            .capacity(MIN_CAPACITY)
            .lock(lock.clone())
            .type_(Some(type_script.clone()).pack())
            .build(),
        old_data,
    );

    let input = CellInput::new_builder()
        .previous_output(input_out_point)
        .build();

    let output = CellOutput::new_builder()
        .capacity(MIN_CAPACITY)
        .lock(lock)
        .type_(Some(type_script).pack())
        .build();

    let tx = TransactionBuilder::default()
        .input(input)
        .output(output)
        .output_data(new_data.pack())
        .build();

    let tx = context.complete_tx(tx);
    context.verify_tx(&tx, 10_000_000)
}

/// **Happy path** — first conquest of an unclaimed territory.
///
/// **Scenario:** A player takes an empty tile on the map (like clicking an
/// unclaimed country in the client for the first time).
///
/// **Input cell (before):**
/// - `owner_id` = 32 zero bytes → unclaimed sentinel
/// - `nation_id` = 0 → no nation owns it yet
/// - `price` = 5_000_000 shannons (listed price)
///
/// **Output cell (after):**
/// - `owner_id` = buyer's lock hash (0xAB…)
/// - `nation_id` = 42 → buyer's pledged home nation
/// - `price` = 6_000_000 → 5M × 1.20 (what the buyer paid / new listed price)
///
/// **Expect:** `verify_tx` succeeds — contract returns 0, tx is valid.
#[test]
fn test_valid_unclaimed_conquest() {
    let old = encode_territory([0u8; 32], 0, 5_000_000);
    let mut buyer = [0u8; 32];
    buyer[0] = 0xAB;
    let new = encode_territory(buyer, 42, conquest_payment(5_000_000));

    let cycles = run_conquest_test(old, new, vec![0, 0]).expect("valid conquest");
    println!("valid conquest cycles: {}", cycles);
}

/// **Reject bad economics** — new price does not match the 20% markup rule.
///
/// **Scenario:** Someone tries to cheat by setting a lower price in the output
/// cell (paying less than the game requires).
///
/// **Input cell:** unclaimed, listed price = 100 shannons  
/// **Output cell:** buyer owns it, but `price` = **119** (should be **120**)
///
/// **Rule tested:** `validate.rs` → `InvalidPriceMarkup`  
/// **Expect:** `verify_tx` fails — contract rejects the transaction.
#[test]
fn test_invalid_price_markup_rejected() {
    let old = encode_territory([0u8; 32], 0, 100);
    let mut buyer = [0u8; 32];
    buyer[0] = 1;
    let new = encode_territory(buyer, 1, 119);

    let result = run_conquest_test(old, new, vec![0, 0]);
    assert!(result.is_err(), "bad markup must fail verification");
}

/// **Reject fake conquest** — owner lock hash does not change.
///
/// **Scenario:** A tile is already owned by player `0xCD…`. The tx tries to
/// "conquer" it but leaves the same `owner_id` in the output — that is not a
/// transfer of ownership, just a price bump.
///
/// **Input cell:** owner = 0xCD…, nation = 10, price = 100  
/// **Output cell:** owner = **0xCD…** (unchanged), nation = 10, price = 120
///
/// **Rule tested:** `validate.rs` → `OwnerUnchanged`  
/// **Expect:** `verify_tx` fails — you cannot conquer what you already hold.
#[test]
fn test_owner_unchanged_rejected() {
    let owner = [0xCDu8; 32];
    let old = encode_territory(owner, 10, 100);
    let new = encode_territory(owner, 10, 120);

    let result = run_conquest_test(old, new, vec![0, 0]);
    assert!(result.is_err(), "same owner must fail");
}

/// **Reject missing pledge** — conquered tile has no home nation set.
///
/// **Scenario:** Buyer updates owner and price correctly, but forgets to set
/// `nation_id` on the output cell. In the game, every conquered tile must
/// record which **Home Nation** (pledged faction) now controls it.
///
/// **Input cell:** unclaimed, price = 100  
/// **Output cell:** new buyer owner, **`nation_id` = 0**, price = 120
///
/// **Rule tested:** `validate.rs` → `InvalidNation`  
/// **Expect:** `verify_tx` fails — conquest must tag a nation.
#[test]
fn test_missing_nation_rejected() {
    let old = encode_territory([0u8; 32], 0, 100);
    let mut buyer = [0u8; 32];
    buyer[0] = 2;
    let new = encode_territory(buyer, 0, 120);

    let result = run_conquest_test(old, new, vec![0, 0]);
    assert!(result.is_err(), "nation_id 0 must fail");
}
