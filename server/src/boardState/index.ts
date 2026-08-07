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
 * WHERE IT LIVES (deterministic, no config)
 *   lock = AlwaysSuccess with fixed args (STATE_LOCK_ARGS), no type script. Both
 *   the server and the browser derive the exact same lock and can find the cell
 *   with a single indexer query — no address to configure or share.
 *
 * ENCODING (v1, compact binary — CKB charges ~1 CKB per byte)
 *   "GEOW" | ver u8 | ts u64le | nationCount u8 (len u8 + utf8)*
 *          | ownerCount u8 (32B lock hash)*
 *          | tileCount u16le ( iso 2B | ownerIdx u8 | nationIdx u8 | price u64le )*
 *   index 0xFF means "none" (unclaimed owner / nation).
 *   Keep in sync with client/src/chain/boardState.ts.
 */
export { STATE_LOCK_ARGS, STATE_MAGIC, STATE_VERSION } from "./constants.js";
export type { StateTile, BoardState, FoundStateCell } from "./types.js";
export { getStateLock } from "./getStateLock.js";
export { encodeBoardState } from "./encodeBoardState.js";
export { decodeBoardState } from "./decodeBoardState.js";
export { findStateCell } from "./findStateCell.js";
