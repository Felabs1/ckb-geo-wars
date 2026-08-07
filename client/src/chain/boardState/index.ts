/**
 * Read the settled board state from CKB.
 *
 * When a Fiber session ends, the game server writes the whole final board into a
 * single state cell on CKB testnet (see server/src/boardState.ts). This module is
 * the browser half: it finds that cell and decodes it, so opening the app on ANY
 * device shows the same settled board — the chain is the source of truth between
 * sessions.
 *
 * The cell lives at a deterministic lock (AlwaysSuccess + fixed args), so there
 * is nothing to configure: server and client derive the identical script.
 */
export { STATE_LOCK_ARGS } from "./constants";
export type { SettledTile, SettledBoard } from "./types";
export { decodeSettledBoard } from "./decodeSettledBoard";
export { fetchSettledBoard } from "./fetchSettledBoard";
