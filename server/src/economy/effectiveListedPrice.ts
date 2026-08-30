import { LATE_SEASON_UNCLAIMED_DISCOUNT_BPS, BPS_DENOM } from "./constants.js";

/**
 * Late-season discount for unclaimed tiles. Season progress is derived from
 * `entryTs` (the round-log entry's own timestamp) against `seasonStartTs`,
 * never wall-clock — replaying the same log must always produce the same
 * price, on any machine, at any later time.
 */
export function effectiveListedPrice(
  listedPrice: bigint,
  isUnclaimed: boolean,
  entryTs: number,
  seasonStartTs: number,
  seasonDurationMs: number
): bigint {
  if (!isUnclaimed) return listedPrice;
  const elapsed = entryTs - seasonStartTs;
  const isLate = seasonDurationMs > 0 && elapsed * 2 >= seasonDurationMs;
  if (!isLate) return listedPrice;
  return (listedPrice * LATE_SEASON_UNCLAIMED_DISCOUNT_BPS) / BPS_DENOM;
}
