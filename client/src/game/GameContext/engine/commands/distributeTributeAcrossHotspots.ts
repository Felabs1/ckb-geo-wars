import type { Dispatch, SetStateAction } from "react";
import type { Tile, Citizen, LastTributeEvent } from "../../../types";
import { processHotspotTribute } from "./processHotspotTribute";
import { TributeAccumulator } from "./TributeAccumulator";

export interface DistributeTributeArgs {
  hotspots: string[];
  buyerNation: string;
  poolPerNation: number;
  grid: Record<string, Tile>;
  playerNation: string;
  getCitizensOfNation: (nation: string, pledged: boolean, playerNation: string) => Citizen[];
  setCitizenYields: Dispatch<SetStateAction<Record<string, number>>>;
  setLastTributeEvent: Dispatch<SetStateAction<LastTributeEvent | null>>;
  logTx: (message: string, colorClass: string) => void;
}

export function distributeTributeAcrossHotspots(a: DistributeTributeArgs): TributeAccumulator {
  const acc: TributeAccumulator = { protocolFromTribute: 0, playerCredit: 0 };
  a.hotspots.forEach((nation) => {
    const citizens = a.getCitizensOfNation(nation, a.playerNation !== "", a.playerNation);
    processHotspotTribute({ nation, buyerNation: a.buyerNation, poolPerNation: a.poolPerNation, grid: a.grid, citizens, playerNation: a.playerNation, setCitizenYields: a.setCitizenYields, setLastTributeEvent: a.setLastTributeEvent, logTx: a.logTx, acc });
  });
  return acc;
}
