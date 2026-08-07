import { FundFlowTransfer } from "../../game/fundFlowTypes";
import { mergeOnChainFeeFlow } from "../fundFlows";
import { computeAllocatedToUser } from "./computeAllocatedToUser";

export interface NetFeeFlowParams {
  netFromWallet?: bigint | null;
  userLockHash: string | null;
  userAddress?: string | null;
}

/** Adds a network-fee transfer for the residual between wallet delta and allocated transfers. */
export function applyNetFeeFlow(flows: FundFlowTransfer[], params: NetFeeFlowParams): FundFlowTransfer[] {
  if (!(params.netFromWallet != null && params.netFromWallet > 0n && params.userLockHash)) return flows;
  const allocated = computeAllocatedToUser(flows);
  return mergeOnChainFeeFlow(flows, {
    userLockHash: params.userLockHash,
    userAddress: params.userAddress,
    netFromWallet: params.netFromWallet,
    alreadyAllocated: allocated,
  });
}
