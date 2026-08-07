import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { walletForLock, networkFeeWallet } from "../walletLabels";
import { transfer } from "./transfer";

export interface MergeOnChainFeeFlowParams {
  userLockHash: string;
  userAddress?: string | null;
  netFromWallet: bigint;
  alreadyAllocated: bigint;
}

export function mergeOnChainFeeFlow(flows: FundFlowTransfer[], params: MergeOnChainFeeFlowParams): FundFlowTransfer[] {
  const fee = params.netFromWallet - params.alreadyAllocated;
  if (fee <= 0n) return flows;
  const buyer = walletForLock(params.userLockHash, { userLockHash: params.userLockHash, userAddress: params.userAddress });
  return [...flows, transfer(buyer, networkFeeWallet(), fee, "on-chain", "Miner / network fee")];
}
