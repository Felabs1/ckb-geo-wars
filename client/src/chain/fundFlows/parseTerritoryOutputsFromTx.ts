import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { parseOnChainTxOutputs, ChainTxOutput } from "./parseOnChainTxOutputs";

/** @deprecated Use parseOnChainTxOutputs */
export function parseTerritoryOutputsFromTx(
  outputs: ChainTxOutput[],
  params: { userLockHash: string | null; userAddress?: string | null }
): FundFlowTransfer[] {
  return parseOnChainTxOutputs(outputs, { txKind: "register", userLockHash: params.userLockHash, userAddress: params.userAddress });
}
