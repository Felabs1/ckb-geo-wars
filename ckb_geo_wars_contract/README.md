# ckb_geo_wars_contract

Rust type scripts for **CKB Geo-Wars** — validates territory conquest on Nervos CKB.

## Quick start

```bash
# From this directory
make build    # compile RISC-V contract → build/release/geo-wars-contract
make test     # integration tests in tests/
```

## Contract layout

| File | Purpose |
|------|---------|
| `src/types.rs` | 48-byte territory cell format (encode/decode) |
| `src/validate.rs` | Conquest rules enforced on-chain |
| `src/errors.rs` | Error codes returned to the VM |
| `src/main.rs` | VM entry point |

See `contracts/geo-wars-contract/README.md` for cell data layout.

## What is validated today

- New listed price = old price × 1.20  
- Owner lock hash must change (real conquest)  
- `nation_id` must be set  
- Output cell meets CKB minimum capacity  

## Next milestones

- CKB payment routing (seller payout, protocol fee, tribute)  
- Script args / witness tying buyer signature to `owner_id`  
- Client builds txs using the same `TerritoryData` bytes  

[ckb-script-templates]: https://github.com/cryptape/ckb-script-templates
