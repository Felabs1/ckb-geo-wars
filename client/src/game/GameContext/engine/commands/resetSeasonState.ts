import type { Dispatch, SetStateAction } from "react";
import type { Tile, LastTributeEvent, ConquestTxBreakdown } from "../../../types";
import type { FundFlowRecord } from "../../../fundFlowTypes";

export interface ResetSeasonStateSetters {
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  setWallet: Dispatch<SetStateAction<number>>;
  setTotalYield: Dispatch<SetStateAction<number>>;
  setCitizenYields: Dispatch<SetStateAction<Record<string, number>>>;
  setLastTributeEvent: Dispatch<SetStateAction<LastTributeEvent | null>>;
  setLastConquestBreakdown: Dispatch<SetStateAction<ConquestTxBreakdown | null>>;
  setLastFundFlow: Dispatch<SetStateAction<FundFlowRecord | null>>;
  setSelectedHexId: Dispatch<SetStateAction<string | null>>;
  setSeasonStart: Dispatch<SetStateAction<number>>;
}

export function resetSeasonState(setters: ResetSeasonStateSetters, fresh: Record<string, Tile>): void {
  setters.setGrid(fresh);
  setters.setWallet(10); setters.setTotalYield(0); setters.setCitizenYields({});
  setters.setLastTributeEvent(null); setters.setLastConquestBreakdown(null); setters.setLastFundFlow(null);
  setters.setSelectedHexId(null);
  setters.setSeasonStart(Date.now());
}
