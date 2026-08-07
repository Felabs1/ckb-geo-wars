import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import type { ChainConquestBreakdown } from "../chainEconomy";
import { walletForLock } from "../walletLabels";
import { transfer } from "./transfer";

export interface SellerPayoutParams {
  buyer: WalletRef;
  protocol: WalletRef;
  breakdown: ChainConquestBreakdown;
  wasUnclaimed: boolean;
  sellerLockHash: string | null;
  sellerPaidOnChain: boolean;
}

export function pushChainSellerPayoutFlow(flows: FundFlowTransfer[], p: SellerPayoutParams): void {
  if (p.sellerPaidOnChain) return;
  if (!p.wasUnclaimed && p.sellerLockHash) {
    const seller = walletForLock(p.sellerLockHash, { fallbackLabel: "Previous owner" });
    flows.push(transfer(p.buyer, seller, p.breakdown.sellerPayoutShannons, "game-ledger", "Seller payout (game ledger)"));
  } else if (p.breakdown.sellerPayoutShannons > 0n) {
    flows.push(transfer(p.buyer, p.protocol, p.breakdown.sellerPayoutShannons, "game-ledger", "Unclaimed tile — seller share → protocol"));
  }
}
