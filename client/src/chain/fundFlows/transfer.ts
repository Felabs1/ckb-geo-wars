import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { shannonsToGameUnits } from "../chainEconomy";

export function transfer(
  from: FundFlowTransfer["from"],
  to: FundFlowTransfer["to"],
  amountShannons: bigint,
  kind: FundFlowTransfer["kind"],
  note?: string
): FundFlowTransfer {
  return { from, to, amountShannons, amountGame: shannonsToGameUnits(amountShannons), kind, note };
}
