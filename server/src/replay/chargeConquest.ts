import type { StateTile } from "../boardState/index.js";
import { RoundEntry } from "./RoundEntry.js";
import { ReplayState } from "./ReplayState.js";
import { creditBalance } from "./creditBalance.js";
import { conquestPrice, protocolFee, tributePool, sellerPayout, effectiveListedPrice } from "../economy/index.js";

export interface ChargeResult {
  payment: bigint;
  tribute: bigint;
}

/**
 * Charges one conquest against the tile's OLD state: verifies the claimed
 * amount is exactly what the economy would charge, then credits the seller
 * (or the protocol, if the tile was unclaimed). Returns payment/tribute for
 * the caller — tribute distribution depends on the tile's NEW nation, which
 * isn't decided until after the flip (see applyRoundEntry.ts).
 */
export function chargeConquest(
  state: ReplayState,
  tile: StateTile,
  entry: RoundEntry,
  seasonStartTs: number,
  seasonDurationMs: number
): ChargeResult {
  const isUnclaimed = tile.owner === null;
  const listed = effectiveListedPrice(tile.price, isUnclaimed, entry.ts, seasonStartTs, seasonDurationMs);
  const payment = conquestPrice(listed);
  if (entry.amountShannons !== payment) {
    throw new Error(`replay: amount mismatch for ${entry.iso} — expected ${payment}, got ${entry.amountShannons}`);
  }
  const fee = protocolFee(payment);
  const tribute = tributePool(payment);
  const seller = sellerPayout(payment, fee, tribute);
  if (tile.owner) creditBalance(state, tile.owner, seller);
  else state.accruedProtocol += seller;
  state.accruedProtocol += fee;
  return { payment, tribute };
}
