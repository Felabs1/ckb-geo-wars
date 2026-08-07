import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Citizen, LastTributeEvent } from "../../../types";
import { computeTributePool } from "./computeTributePool";
import { distributeTributeAcrossHotspots } from "./distributeTributeAcrossHotspots";
import { creditPlayerTribute } from "./creditPlayerTribute";

interface ProcessImperialTributeDeps {
  myNationRef: MutableRefObject<string>;
  setCitizenYields: Dispatch<SetStateAction<Record<string, number>>>;
  setLastTributeEvent: Dispatch<SetStateAction<LastTributeEvent | null>>;
  setWallet: Dispatch<SetStateAction<number>>;
  setTotalYield: Dispatch<SetStateAction<number>>;
  getCitizensOfNation: (nation: string, pledged: boolean, playerNation: string) => Citizen[];
  logTx: (message: string, colorClass: string) => void;
  showToast: (message: string, type?: "info" | "success" | "warning" | "error") => void;
  addToProtocol: (amount: number) => void;
}

export function useProcessImperialTribute(deps: ProcessImperialTributeDeps) {
  return useCallback((payment: number, buyerNation: string, grid: Record<string, Tile>, hotspotsAfter: string[]) => {
    if (hotspotsAfter.length === 0) return;
    const { poolPerNation } = computeTributePool(payment, hotspotsAfter.length);
    const playerNation = deps.myNationRef.current;
    const acc = distributeTributeAcrossHotspots({ hotspots: hotspotsAfter, buyerNation, poolPerNation, grid, playerNation, getCitizensOfNation: deps.getCitizensOfNation, setCitizenYields: deps.setCitizenYields, setLastTributeEvent: deps.setLastTributeEvent, logTx: deps.logTx });
    if (acc.protocolFromTribute > 0) deps.addToProtocol(acc.protocolFromTribute);
    creditPlayerTribute(acc.playerCredit, deps.setWallet, deps.setTotalYield, deps.showToast);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.getCitizensOfNation, deps.logTx, deps.showToast, deps.addToProtocol]);
}
