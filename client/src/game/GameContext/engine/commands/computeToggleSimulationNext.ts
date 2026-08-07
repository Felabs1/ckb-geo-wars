import type { MutableRefObject } from "react";
import type { ChainHandlers } from "../../types";
import { TESTNET_STORAGE_KEY } from "../../persistence";

type LogTxFn = (message: string, colorClass: string) => void;

export function computeToggleSimulationNext(prev: boolean, chainHandlersRef: MutableRefObject<ChainHandlers | null>, logTx: LogTxFn): boolean {
  const next = !prev;
  sessionStorage.setItem(TESTNET_STORAGE_KEY, String(next));
  logTx(next ? "== TESTNET MODE · Geo-Wars script linked ==" : "== SIMULATION PAUSED · Demo economy ==", next ? "text-emerald-500 font-bold" : "text-amber-500");
  if (next) void chainHandlersRef.current?.syncFromChain();
  return next;
}
