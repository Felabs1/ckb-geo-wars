import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { demoGameWallet } from "../walletLabels";
import { gameTransfer } from "./gameTransfer";
import { DemoConquestBreakdown } from "./DemoConquestBreakdown";
import { DemoTributeRecipient } from "./DemoTributeRecipient";
import { pushDemoSellerPayoutFlow } from "./pushDemoSellerPayoutFlow";
import { pushDemoTributeFlows } from "./pushDemoTributeFlows";

export interface BuildDemoConquestFlowsParams {
  buyerId: string;
  sellerId: string;
  wasUnclaimed: boolean;
  breakdown: DemoConquestBreakdown;
  tributeRecipients?: DemoTributeRecipient[];
}

export function buildDemoConquestFlows(params: BuildDemoConquestFlowsParams): FundFlowTransfer[] {
  const buyer = demoGameWallet("You (game wallet)", params.buyerId, "user");
  const protocol = demoGameWallet("Protocol Treasury", "protocol", "protocol");
  const flows: FundFlowTransfer[] = [];
  pushDemoSellerPayoutFlow(flows, buyer, protocol, params.sellerId, params.wasUnclaimed, params.breakdown);
  flows.push(gameTransfer(buyer, protocol, params.breakdown.protocolFee, "1% protocol fee"));
  pushDemoTributeFlows(flows, buyer, params.breakdown.tributePool, params.tributeRecipients);
  return flows;
}
