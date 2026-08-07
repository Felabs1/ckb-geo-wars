import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";

export function useCancelFundFlow(setShowFundFlow: Dispatch<SetStateAction<boolean>>, setFundFlowAction: Dispatch<SetStateAction<"conquer" | "register" | null>>) {
  return useCallback(() => {
    setShowFundFlow(false);
    setFundFlowAction(null);
  }, [setShowFundFlow, setFundFlowAction]);
}
