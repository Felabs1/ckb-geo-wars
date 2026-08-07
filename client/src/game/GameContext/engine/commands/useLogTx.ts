import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { TxLogEntry } from "../../../types";
import { nextId } from "../../persistence";

export function useLogTx(setTxLog: Dispatch<SetStateAction<TxLogEntry[]>>) {
  return useCallback((message: string, colorClass: string) => {
    setTxLog((prev) => [{ id: nextId(), message, colorClass }, ...prev.slice(0, 49)]);
  }, [setTxLog]);
}
