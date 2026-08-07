import { ccc } from "@ckb-ccc/connector-react";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { parseOnChainTxOutputs } from "../fundFlows";
import { fetchParsedTxOutputs } from "./fetchParsedTxOutputs";
import { applyNetFeeFlow } from "./applyNetFeeFlow";

export interface BuildOnChainFlowsParams {
  txKind: "register" | "conquer";
  userLockHash: string | null;
  userAddress?: string | null;
  sellerLockHash?: string | null;
  netFromWallet?: bigint | null;
}

export async function buildOnChainFlowsFromTx(client: ccc.Client, txHash: string, params: BuildOnChainFlowsParams): Promise<FundFlowTransfer[]> {
  const parsed = await fetchParsedTxOutputs(client, txHash);
  if (!parsed) return [];
  const flows = parseOnChainTxOutputs(parsed.outputs, params);
  return applyNetFeeFlow(flows, params);
}
