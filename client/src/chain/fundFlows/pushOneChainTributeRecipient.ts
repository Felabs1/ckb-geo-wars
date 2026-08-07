import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { walletForLock } from "../walletLabels";
import { gameTransfer } from "./gameTransfer";
import { TributeRecipient } from "./TributeRecipient";

export function pushOneChainTributeRecipient(flows: FundFlowTransfer[], buyer: WalletRef, r: TributeRecipient): void {
  if (r.amountGame <= 0) return;
  flows.push(gameTransfer(buyer, walletForLock(r.lockHash, { fallbackLabel: r.label }), r.amountGame, "Imperial tribute share"));
}
