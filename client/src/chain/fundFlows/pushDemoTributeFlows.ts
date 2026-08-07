import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { demoGameWallet } from "../walletLabels";
import { gameTransfer } from "./gameTransfer";
import { DemoTributeRecipient } from "./DemoTributeRecipient";
import { pushOneDemoTributeRecipient } from "./pushOneDemoTributeRecipient";

export function pushDemoTributeFlows(flows: FundFlowTransfer[], buyer: WalletRef, tributePool: number, recipients?: DemoTributeRecipient[]): void {
  if (recipients && recipients.length > 0) {
    recipients.forEach((r) => pushOneDemoTributeRecipient(flows, buyer, r));
    return;
  }
  flows.push(gameTransfer(buyer, demoGameWallet("Top 3 Hotspot pools", "tribute"), tributePool, "2% tribute"));
}
