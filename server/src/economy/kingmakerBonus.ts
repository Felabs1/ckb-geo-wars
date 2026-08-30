import { KINGMAKER_BONUS_BPS, BPS_DENOM } from "./constants.js";

/** Funded from the protocol's fee cut, not the seller's payout — see
 *  replay/applyKingmaker.ts. */
export function kingmakerBonus(payment: bigint): bigint {
  return (payment * KINGMAKER_BONUS_BPS) / BPS_DENOM;
}
