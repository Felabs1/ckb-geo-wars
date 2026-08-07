import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { demoGameWallet } from "../walletLabels";
import { gameTransfer } from "./gameTransfer";
import { DemoConquestBreakdown } from "./DemoConquestBreakdown";

export function pushDemoSellerPayoutFlow(flows: FundFlowTransfer[], buyer: WalletRef, protocol: WalletRef, sellerId: string, wasUnclaimed: boolean, breakdown: DemoConquestBreakdown): void {
  if (!wasUnclaimed && sellerId !== "System") {
    const sellerLabel = sellerId === "You" ? "You (game wallet)" : sellerId;
    flows.push(gameTransfer(buyer, demoGameWallet(sellerLabel, sellerId), breakdown.sellerPayout, "Principal + profit − fees"));
  } else if (breakdown.sellerPayout > 0) {
    flows.push(gameTransfer(buyer, protocol, breakdown.sellerPayout, "Unclaimed — to protocol"));
  }
}
