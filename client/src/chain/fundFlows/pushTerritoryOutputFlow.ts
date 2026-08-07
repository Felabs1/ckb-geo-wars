import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { walletForLock } from "../walletLabels";
import { transfer } from "./transfer";
import { ParseOnChainTxOutputsParams } from "./ParseOnChainTxOutputsParams";

export function pushTerritoryOutputFlow(flows: FundFlowTransfer[], out: { capacity: bigint }, territory: WalletRef, recycledTerritory: WalletRef, params: ParseOnChainTxOutputsParams): void {
  if (params.txKind === "register" && params.userLockHash) {
    const buyer = walletForLock(params.userLockHash, { userLockHash: params.userLockHash, userAddress: params.userAddress });
    flows.push(transfer(buyer, territory, out.capacity, "on-chain", "New territory cell — CKB locked from your JoyID"));
  } else if (params.txKind === "conquer") {
    flows.push(transfer(recycledTerritory, territory, out.capacity, "on-chain", "Territory cell recycled (same ~61 CKB — not a new deposit from you)"));
  }
}
