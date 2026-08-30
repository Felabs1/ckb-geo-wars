/**
 * Pre-migration args for the AlwaysSuccess-locked state cell. READ ONLY — kept
 * so a board settled before the lock migration can still be found and carried
 * forward. Nothing writes to this lock any more: an AlwaysSuccess cell can be
 * spent by anyone, which meant anyone could rewrite the whole board.
 */
export const LEGACY_STATE_LOCK_ARGS = "0x47454f5753543031"; // "GEOWST01"

export const STATE_MAGIC = [0x47, 0x45, 0x4f, 0x57]; // "GEOW"
export const STATE_VERSION = 1;
export const NONE = 0xff;
