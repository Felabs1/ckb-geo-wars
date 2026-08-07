import type { FundFlowRecord, FundFlowTransfer } from "../../../fundFlowTypes";
import { TESTNET_EXPLORER_TX } from "../../../../chain";

export function buildPrependedFundFlow(prev: FundFlowRecord | null, title: string, txHash: string, onChainTransfers: FundFlowTransfer[]): FundFlowRecord {
  return {
    id: prev?.id ?? `flow-${Date.now()}`,
    title,
    txHash,
    explorerUrl: TESTNET_EXPLORER_TX(txHash),
    timestamp: Date.now(),
    transfers: [...onChainTransfers, ...(prev?.transfers ?? [])],
  };
}
