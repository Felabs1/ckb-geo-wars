import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { walletForLock } from "../walletLabels";
import { sellerOnChainPayoutCapacity } from "../resolveOwnerLock";
import { transfer } from "./transfer";

export interface SellerLiquidationPreviewParams {
  wasUnclaimed: boolean;
  sellerLockHash: string | null;
  listedShannons: bigint;
}

export function pushSellerLiquidationPreview(flows: FundFlowTransfer[], buyer: WalletRef, params: SellerLiquidationPreviewParams): void {
  if (params.wasUnclaimed || !params.sellerLockHash) return;
  const payout = sellerOnChainPayoutCapacity(params.listedShannons);
  const seller = walletForLock(params.sellerLockHash, { fallbackLabel: "Previous owner" });
  flows.unshift(transfer(buyer, seller, payout, "on-chain", "Real CKB liquidation to previous owner's JoyID (CKB min cell size)"));
}
