import type { Dispatch, SetStateAction } from "react";
import type { LastTributeEvent } from "../../../types";
import type { TributeShare } from "../../../tribute";
import { buildTributeSummaryLine } from "./buildTributeSummaryLine";

export function recordPlayerTributeEvent(nation: string, poolPerNation: number, buyerNation: string, shares: TributeShare[], unallocated: number, setLastTributeEvent: Dispatch<SetStateAction<LastTributeEvent | null>>, logTx: (m: string, c: string) => void): void {
  setLastTributeEvent({ nation, totalPool: poolPerNation, buyerNation, shares, unallocated });
  logTx(buildTributeSummaryLine(nation, poolPerNation, shares, unallocated), "text-amber-400 font-bold");
}
