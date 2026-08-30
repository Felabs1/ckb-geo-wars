/**
 * Read the settled board state from CKB.
 *
 * When a Fiber session ends, the game server writes the whole final board into a
 * single state cell on CKB testnet (see server/src/boardState/). This module is
 * the browser half: it finds that cell and decodes it, so opening the app on ANY
 * device shows the same settled board — the chain is the source of truth between
 * sessions.
 *
 * FINDING THE CELL
 *   The cell is owned by the settlement key's lock and carries a Type ID type
 *   script, so only the settler can rewrite it and exactly one can exist. Type ID
 *   args are only knowable after creation, so we look them up in this order:
 *     1. REACT_APP_GEO_STATE_TYPE_ARGS — pinned at build time, trustless
 *     2. the game server's /healthz — convenient, trusts the server
 *     3. the legacy AlwaysSuccess cell — a board settled before the migration
 *
 * ENCODING
 *   v2 stores each owner's full lock (via a shared lock-code dictionary), not
 *   just a hash — the "is this me?" comparison still only needs the hash, so
 *   that's still all SettledTile exposes; findMyLedgerEntry surfaces the
 *   fuller per-owner ledger (currently always balance 0 — no round log yet).
 *   v1 is still decode-only for a pre-migration cell. Keep the encoding in
 *   sync with server/src/boardState/.
 */
export { LEGACY_STATE_LOCK_ARGS, STATE_TYPE_ARGS } from "./constants";
export type { SettledTile, SettledBoard, LedgerEntry, LockRef } from "./types";
export { decodeSettledBoard } from "./decodeSettledBoard";
export { findMyLedgerEntry } from "./findMyLedgerEntry";
export { fetchSettledBoard } from "./fetchSettledBoard";
