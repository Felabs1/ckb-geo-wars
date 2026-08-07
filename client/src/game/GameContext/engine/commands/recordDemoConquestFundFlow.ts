import type { Tile } from "../../../types";
import type { FundFlowRecord } from "../../../fundFlowTypes";
import type { ConquestBreakdown } from "../../../economy";
import { createFundFlowRecord, buildDemoConquestFlows } from "../../../../chain";
import { DemoTributeRecipient } from "./DemoTributeRecipient";

type RecordFundFlowFn = (record: FundFlowRecord) => void;

export function recordDemoConquestFundFlow(tile: Tile, oldOwnerId: string, victimNation: string, breakdown: ConquestBreakdown, tributeRecipients: DemoTributeRecipient[], recordFundFlow: RecordFundFlowFn): void {
  recordFundFlow(createFundFlowRecord({
    title: `Conquest · ${tile.name}`,
    transfers: buildDemoConquestFlows({ buyerId: "You", sellerId: oldOwnerId, wasUnclaimed: victimNation === "Unclaimed", breakdown, tributeRecipients }),
  }));
}
