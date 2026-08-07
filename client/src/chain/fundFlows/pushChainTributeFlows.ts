import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import type { ChainConquestBreakdown } from "../chainEconomy";
import { walletForLock } from "../walletLabels";
import { transfer } from "./transfer";
import { TributeRecipient } from "./TributeRecipient";
import { pushOneChainTributeRecipient } from "./pushOneChainTributeRecipient";

export function pushChainTributeFlows(flows: FundFlowTransfer[], buyer: WalletRef, breakdown: ChainConquestBreakdown, recipients?: TributeRecipient[]): void {
  if (recipients && recipients.length > 0) {
    recipients.forEach((r) => pushOneChainTributeRecipient(flows, buyer, r));
    return;
  }
  const pool = walletForLock("tribute:hotspots", { fallbackLabel: "Top 3 Hotspot pools" });
  flows.push(transfer(buyer, pool, breakdown.tributePoolShannons, "game-ledger", "2% tribute → hotspot citizens"));
}
