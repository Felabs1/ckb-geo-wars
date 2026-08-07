import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { formatShannonsAsCkb } from "../../chain/territoryData";

export function formatAmount(transfer: FundFlowTransfer, useCkb: boolean): string {
  if (useCkb) return transfer.kind === "on-chain" ? formatShannonsAsCkb(transfer.amountShannons) : `${transfer.amountGame.toFixed(4)} CKB`;
  return `$${transfer.amountGame.toFixed(4)}`;
}
