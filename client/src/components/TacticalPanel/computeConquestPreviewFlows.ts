import { buildConquerPreviewOnChain, buildGameConquestFlows, sellerOnChainPayoutCapacity } from "../../chain";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import type { TributeRecipient } from "./computeTributeRecipients";

interface ConquestPreviewParams {
  userLockHash: string; userAddress: string | null; sellerLock: string | null;
  wasUnclaimed: boolean; listedShannons: bigint; tributeRecipients: TributeRecipient[];
}

export function computeConquestPreviewFlows(p: ConquestPreviewParams): FundFlowTransfer[] {
  const onChain = buildConquerPreviewOnChain({ buyerLockHash: p.userLockHash, buyerAddress: p.userAddress, sellerLockHash: p.sellerLock, wasUnclaimed: p.wasUnclaimed, listedShannons: p.listedShannons });
  const sellerOnChainShannons = p.wasUnclaimed ? 0n : sellerOnChainPayoutCapacity(p.listedShannons);
  const game = buildGameConquestFlows({ buyerLockHash: p.userLockHash, buyerAddress: p.userAddress, sellerLockHash: p.sellerLock, wasUnclaimed: p.wasUnclaimed, listedShannons: p.listedShannons, sellerOnChainShannons, tributeRecipients: p.tributeRecipients });
  return [...onChain, ...game];
}
