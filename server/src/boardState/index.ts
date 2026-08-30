/**
 * Geo-Wars settled board state — the on-chain record of a finished Fiber session.
 *
 * THE MODEL
 *   play on Fiber (fast, off-chain)  ->  game ends  ->  the WHOLE final board is
 *   written into ONE cell on CKB testnet  ->  any device reading that cell sees
 *   the same board. That cell is the game's settled state.
 *
 * WHY ONE CELL (not one cell per territory)
 *   Each territory cell locks ~610 CKB and the deployed type script only accepts
 *   "conquest-shaped" updates (owner must change, price must be exactly old*1.2,
 *   cell must already exist). That makes a per-territory settlement both very
 *   expensive and unable to express an arbitrary final board. One state cell can
 *   hold the entire board, always succeeds, and is re-spent on each settlement so
 *   only the first one costs capacity (later ones are just fees).
 *
 * WHO MAY REWRITE IT
 *   lock = the settlement key's secp256k1 lock, so only the settler can spend it.
 *   type = Type ID, so exactly one such cell can ever exist and no one can plant
 *   a decoy board with a newer timestamp. This replaces the original
 *   AlwaysSuccess + fixed-args cell, which ANY testnet user could rewrite;
 *   LEGACY_STATE_LOCK_ARGS still exists so an old board can be found once and
 *   carried into the new cell.
 *
 *   The trade-off is explicit: the board is now centrally controlled by the
 *   settlement key. That was already true in practice (the server is
 *   authoritative) — this makes it honest rather than open. Multi-sig is the
 *   follow-up.
 *
 * ENCODING (v2, compact binary — CKB charges ~1 CKB per byte)
 *   === HEADER (72 bytes) ===
 *     magic "GEOW"(4) | version u8(=2) | flags u8 | season_id u16le
 *     | ts u64le | epoch u32le | conquest_count u32le | accrued_protocol u64le
 *     | accrued_owners u64le | round_root [32]
 *   === LOCK-CODE DICTIONARY ===  code_count u8, then (code_hash[32] | hash_type u8)*
 *   === PROTOCOL LOCK ===         code_idx u8 | args_len u8 | args
 *   === OWNER LEDGER ===          owner_count u16le, then (code_idx u8 | args_len u8 | args | balance u64le)*
 *   === NATIONS ===               nation_count u8, then (name_len u8 | utf8)*
 *   === TILES ===                 tile_count u16le, then (iso[2] | owner_idx u16le | nation_idx u8 | price u64le)*
 *   NONE_OWNER=0xFFFF, NONE_NATION=0xFF. No trailing bytes.
 *
 *   The owner ledger stores each owner's FULL lock (via the lock-code
 *   dictionary + per-owner args), not just a hash — a payout can be built
 *   directly from the settled board, no transaction scanning. Every
 *   dictionary is strictly ascending, which makes a duplicate ISO, owner, or
 *   lock code structurally unrepresentable rather than merely disallowed.
 *
 *   accrued_protocol / accrued_owners / round_root / conquest_count are
 *   always zero/empty for now — there is no round log yet (a later phase
 *   introduces it). Keep in sync with client/src/chain/boardState/.
 *
 *   v1 is decode-only, kept so a pre-migration cell can still be found and
 *   upconverted (see v2/upconvertV1.ts) — nothing encodes v1 any more.
 */
export { LEGACY_STATE_LOCK_ARGS, STATE_MAGIC } from "./constants.js";
export type { StateTile, BoardState, FoundStateCell, LedgerEntry } from "./types.js";
export { getStateLock } from "./getStateLock.js";
export { getLegacyStateLock } from "./getLegacyStateLock.js";
export { getStateTypeScript } from "./getStateTypeScript.js";
export { getStateTypeArgs, setStateTypeArgs, stateTypeArgsPinned } from "./stateTypeArgs.js";
export { encodeBoardStateV2 as encodeBoardState } from "./v2/index.js";
export type { EncodeBoardStateV2Input } from "./v2/index.js";
export { decodeBoardState } from "./decodeBoardState.js";
export { findStateCell } from "./findStateCell.js";
export { findStateCellByLock } from "./findStateCellByLock.js";
export { allowUnpinnedDiscovery } from "./allowUnpinnedDiscovery.js";
