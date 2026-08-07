import type { Dispatch, SetStateAction } from "react";
import type { Tile, Citizen, LastTributeEvent } from "../../../types";
import { splitTributeAmongCitizens } from "../../../tribute";
import { applyCitizenYieldShares } from "./applyCitizenYieldShares";
import { recordPlayerTributeEvent } from "./recordPlayerTributeEvent";
import { TributeAccumulator } from "./TributeAccumulator";

export interface ProcessHotspotTributeArgs {
  nation: string;
  buyerNation: string;
  poolPerNation: number;
  grid: Record<string, Tile>;
  citizens: Citizen[];
  playerNation: string;
  setCitizenYields: Dispatch<SetStateAction<Record<string, number>>>;
  setLastTributeEvent: Dispatch<SetStateAction<LastTributeEvent | null>>;
  logTx: (message: string, colorClass: string) => void;
  acc: TributeAccumulator;
}

export function processHotspotTribute(a: ProcessHotspotTributeArgs): void {
  if (a.nation === a.buyerNation) return;
  const { shares, unallocated } = splitTributeAmongCitizens(a.poolPerNation, a.citizens, a.grid);
  a.acc.protocolFromTribute += unallocated;
  if (shares.length === 0) return void (a.acc.protocolFromTribute += a.poolPerNation);
  applyCitizenYieldShares(a.setCitizenYields, shares);
  const playerShare = shares.find((s) => s.citizenId === "You");
  if (playerShare) a.acc.playerCredit += playerShare.amount;
  if (a.nation === a.playerNation) recordPlayerTributeEvent(a.nation, a.poolPerNation, a.buyerNation, shares, unallocated, a.setLastTributeEvent, a.logTx);
}
