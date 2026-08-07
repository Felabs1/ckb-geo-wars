import { MIN_CELL_CAPACITY } from "../config";
import { computeChainConquestBreakdown } from "../chainEconomy";

/** Minimum CKB sent to seller on conquest (CKB cell occupancy floor). */
export function sellerOnChainPayoutCapacity(listedShannons: bigint): bigint {
  const payout = computeChainConquestBreakdown(listedShannons).sellerPayoutShannons;
  return payout > MIN_CELL_CAPACITY ? payout : MIN_CELL_CAPACITY;
}
