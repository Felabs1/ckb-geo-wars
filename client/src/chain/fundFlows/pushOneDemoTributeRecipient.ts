import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { demoGameWallet } from "../walletLabels";
import { gameTransfer } from "./gameTransfer";
import { DemoTributeRecipient } from "./DemoTributeRecipient";

export function pushOneDemoTributeRecipient(flows: FundFlowTransfer[], buyer: WalletRef, r: DemoTributeRecipient): void {
  if (r.amount <= 0) return;
  flows.push(gameTransfer(buyer, demoGameWallet(r.label, r.id), r.amount, "Imperial tribute share"));
}
