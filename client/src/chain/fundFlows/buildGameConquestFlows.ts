import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { computeChainConquestBreakdown } from "../chainEconomy";
import { resolveConquestWallets } from "./resolveConquestWallets";
import { isSellerPaidOnChain } from "./isSellerPaidOnChain";
import { pushChainSellerPayoutFlow } from "./pushChainSellerPayoutFlow";
import { pushProtocolFeeFlow } from "./pushProtocolFeeFlow";
import { pushChainTributeFlows } from "./pushChainTributeFlows";
import { TributeRecipient } from "./TributeRecipient";

export interface BuildGameConquestFlowsParams {
  buyerLockHash: string;
  buyerAddress?: string | null;
  sellerLockHash: string | null;
  wasUnclaimed: boolean;
  listedShannons: bigint;
  sellerOnChainShannons?: bigint;
  tributeRecipients?: TributeRecipient[];
}

export function buildGameConquestFlows(params: BuildGameConquestFlowsParams): FundFlowTransfer[] {
  const breakdown = computeChainConquestBreakdown(params.listedShannons);
  const { buyer, protocol } = resolveConquestWallets(params.buyerLockHash, params.buyerAddress);
  const sellerPaidOnChain = isSellerPaidOnChain(params.sellerOnChainShannons, params.wasUnclaimed, params.sellerLockHash);
  const flows: FundFlowTransfer[] = [];
  pushChainSellerPayoutFlow(flows, { buyer, protocol, breakdown, wasUnclaimed: params.wasUnclaimed, sellerLockHash: params.sellerLockHash, sellerPaidOnChain });
  pushProtocolFeeFlow(flows, buyer, protocol, breakdown.protocolFeeShannons);
  pushChainTributeFlows(flows, buyer, breakdown, params.tributeRecipients);
  return flows;
}
