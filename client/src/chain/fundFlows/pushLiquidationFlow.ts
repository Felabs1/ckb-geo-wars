import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { walletForLock } from "../walletLabels";
import { transfer } from "./transfer";
import { matchesLock } from "./matchesLock";
import { ParseOnChainTxOutputsParams } from "./ParseOnChainTxOutputsParams";

export function pushLiquidationFlow(flows: FundFlowTransfer[], out: { lockHash: string; capacity: bigint }, params: ParseOnChainTxOutputsParams): void {
  const isBuyer = matchesLock(out.lockHash, params.userLockHash);
  const isSeller = matchesLock(out.lockHash, params.sellerLockHash);
  if (!isSeller || !params.userLockHash || isBuyer) return;
  const buyer = walletForLock(params.userLockHash, { userLockHash: params.userLockHash, userAddress: params.userAddress });
  const seller = walletForLock(params.sellerLockHash!, { userLockHash: params.userLockHash, fallbackLabel: "Previous owner" });
  flows.push(transfer(buyer, seller, out.capacity, "on-chain", "Liquidation — real CKB to previous owner's JoyID"));
}
