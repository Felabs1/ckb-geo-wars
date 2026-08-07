import type { FundFlowRecord, FundFlowTransfer } from "../../game/fundFlowTypes";
import { TESTNET_EXPLORER_TX } from "../config";
import { nextFundFlowId } from "./flowIdCounter";

export interface CreateFundFlowRecordParams {
  title: string;
  txHash?: string;
  transfers: FundFlowTransfer[];
}

export function createFundFlowRecord(params: CreateFundFlowRecordParams): FundFlowRecord {
  return {
    id: nextFundFlowId(),
    title: params.title,
    txHash: params.txHash,
    explorerUrl: params.txHash ? TESTNET_EXPLORER_TX(params.txHash) : undefined,
    timestamp: Date.now(),
    transfers: params.transfers,
  };
}
