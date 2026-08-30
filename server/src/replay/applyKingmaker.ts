import type { LockRef } from "../identity/index.js";
import { ReplayState } from "./ReplayState.js";
import { creditBalance } from "./creditBalance.js";
import { kingmakerBonus } from "../economy/index.js";

/** Funded from the protocol's own fee cut, not the seller's payout. */
export function applyKingmaker(state: ReplayState, buyer: LockRef, payment: bigint): void {
  const bonus = kingmakerBonus(payment);
  state.accruedProtocol -= bonus;
  creditBalance(state, buyer, bonus);
}
