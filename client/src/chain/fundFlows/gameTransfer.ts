import type { FundFlowTransfer } from "../../game/fundFlowTypes";

export function gameTransfer(from: FundFlowTransfer["from"], to: FundFlowTransfer["to"], amountGame: number, note?: string): FundFlowTransfer {
  const shannons = BigInt(Math.round(amountGame * 100_000_000));
  return { from, to, amountShannons: shannons, amountGame, kind: "game-ledger", note };
}
