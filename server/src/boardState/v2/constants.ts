export { STATE_MAGIC } from "../constants.js";

export const STATE_VERSION_V1 = 1;
export const STATE_VERSION_V2 = 2;

export const HEADER_LEN = 72;

/** flags bits */
export const FLAG_SEASON_CLOSED = 1 << 0;
/** Genesis carried over from a v1 migration rather than created fresh —
 *  its owners are trusted by construction, not derived on-chain. */
export const FLAG_IMPORTED = 1 << 1;

export const NONE_OWNER = 0xffff;
export const NONE_NATION = 0xff;

export const MAX_LOCK_CODES = 0xff;
export const MAX_OWNERS = 0xffff;
export const MAX_NATIONS = 0xfe; // 0xff is NONE_NATION
export const MAX_TILES = 0xffff;
