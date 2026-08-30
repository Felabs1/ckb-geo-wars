/**
 * Pre-migration args for the AlwaysSuccess-locked state cell. READ ONLY — kept
 * so a board settled before the lock migration still loads. That cell could be
 * rewritten by anyone on testnet, which is why it was replaced.
 */
export const LEGACY_STATE_LOCK_ARGS = "0x47454f5753543031"; // "GEOWST01"

/**
 * Type ID args pinning the one true state cell. When set, board discovery is
 * unforgeable — Type ID guarantees at most one live cell carries these args.
 * When unset, the client asks the game server (/healthz) instead, which works
 * but trusts the server to name the right cell. The server prints the value to
 * pin after each settlement.
 */
export const STATE_TYPE_ARGS = process.env.REACT_APP_GEO_STATE_TYPE_ARGS?.trim() || null;

export const MAGIC = [0x47, 0x45, 0x4f, 0x57]; // "GEOW"
export const VERSION = 1;
export const NONE = 0xff;
