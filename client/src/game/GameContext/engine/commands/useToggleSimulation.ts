import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { ChainHandlers } from "../../types";
import { computeToggleSimulationNext } from "./computeToggleSimulationNext";

type LogTxFn = (message: string, colorClass: string) => void;

export function useToggleSimulation(setIsSimulating: Dispatch<SetStateAction<boolean>>, chainHandlersRef: MutableRefObject<ChainHandlers | null>, logTx: LogTxFn) {
  return useCallback(() => {
    setIsSimulating((prev) => computeToggleSimulationNext(prev, chainHandlersRef, logTx));
  }, [logTx, setIsSimulating, chainHandlersRef]);
}
