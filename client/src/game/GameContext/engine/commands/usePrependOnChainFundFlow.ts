import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { FundFlowRecord, FundFlowTransfer } from "../../../fundFlowTypes";
import { chainDebug } from "../../../../chain";
import { buildPrependedFundFlow } from "./buildPrependedFundFlow";

export interface PrependOnChainFundFlowParams {
  title: string;
  txHash: string;
  onChainTransfers: FundFlowTransfer[];
}

export function usePrependOnChainFundFlow(setLastFundFlow: Dispatch<SetStateAction<FundFlowRecord | null>>) {
  return useCallback((params: PrependOnChainFundFlowParams) => {
    setLastFundFlow((prev) => {
      const merged = buildPrependedFundFlow(prev, params.title, params.txHash, params.onChainTransfers);
      chainDebug.step("Economy", "prependOnChainFundFlow", merged);
      return merged;
    });
  }, [setLastFundFlow]);
}
