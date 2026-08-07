import { FundFlowTransfer } from "../../game/fundFlowTypes";

/** Sum of on-chain transfers already flowing to the connected user (e.g. seller payout). */
export function computeAllocatedToUser(flows: FundFlowTransfer[]): bigint {
  return flows.reduce((sum, f) => {
    if (f.kind !== "on-chain") return sum;
    if (f.from.label.includes("Your JoyID")) return sum + f.amountShannons;
    return sum;
  }, 0n);
}
