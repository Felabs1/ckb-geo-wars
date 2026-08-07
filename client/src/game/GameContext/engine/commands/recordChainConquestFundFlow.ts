import type { FundFlowRecord } from "../../../fundFlowTypes";
import type { ChainConquestBreakdown } from "../../../../chain/chainEconomy";
import { createFundFlowRecord, buildGameConquestFlows } from "../../../../chain";
import { ChainTributeRecipient } from "./ChainTributeRecipient";
import { RecordChainConquestParams } from "./RecordChainConquestParams";

type RecordFundFlowFn = (record: FundFlowRecord) => void;

export function recordChainConquestFundFlow(params: RecordChainConquestParams, breakdown: ChainConquestBreakdown, tributeRecipients: ChainTributeRecipient[], recordFundFlow: RecordFundFlowFn): void {
  recordFundFlow(createFundFlowRecord({
    title: `Conquest · ${params.tileName}`,
    transfers: buildGameConquestFlows({
      buyerLockHash: params.buyerLockHash, buyerAddress: params.buyerAddress, sellerLockHash: params.victimOwnerLockHash,
      wasUnclaimed: params.wasUnclaimed, listedShannons: breakdown.listedShannons,
      sellerOnChainShannons: params.sellerPayoutOnChain ?? 0n, tributeRecipients,
    }),
  }));
}
