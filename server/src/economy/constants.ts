/**
 * Faithfully ported from the client's demo economy (game/economy/constants.ts,
 * game/tribute/), converted to basis points and bigint shannons so a
 * settlement's arithmetic is exact — no float ever touches a real payout.
 * NEW_PLAYER_BONUS is deliberately not ported: it's a one-time sandbox wallet
 * bonus on pledge, not part of conquest economics.
 */
export const BPS_DENOM = 10000n;

/** Conquest markup: payment = listed + listed/5 (i.e. ×1.2). */
export const MARKUP_DIVISOR = 5n;

export const PROTOCOL_FEE_BPS = 100n; // 1%
export const TRIBUTE_BPS = 200n; // 2%
export const KINGMAKER_BONUS_BPS = 50n; // 0.5%
export const MAX_OWNER_TRIBUTE_SHARE_BPS = 4000n; // 40%
export const MIN_EMPIRE_FOR_TRIBUTE_SHANNONS = 100_000n; // 0.001 CKB

export const HOTSPOT_COUNT = 3;

export const LATE_SEASON_UNCLAIMED_DISCOUNT_BPS = 5000n; // 50% off
