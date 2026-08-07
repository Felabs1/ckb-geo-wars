import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { FundFlowRecord } from "../../../fundFlowTypes";
import { chainDebug } from "../../../../chain";

export function useRecordFundFlow(setLastFundFlow: Dispatch<SetStateAction<FundFlowRecord | null>>) {
  return useCallback((record: FundFlowRecord) => {
    chainDebug.step("Economy", "recordFundFlow", { title: record.title, transferCount: record.transfers.length });
    setLastFundFlow(record);
  }, [setLastFundFlow]);
}
