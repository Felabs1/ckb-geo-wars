import { useMemo } from "react";
import type { Tile, CitizenYieldRow } from "../../../types";

type BuildRowsFn = (nation: string, grid: Record<string, Tile>, pledged: boolean, playerNation: string, yields: Record<string, number>) => CitizenYieldRow[];

export function useCitizenYieldRows(hasPledged: boolean, myNation: string, grid: Record<string, Tile>, citizenYields: Record<string, number>, buildCitizenYieldRows: BuildRowsFn) {
  return useMemo(() => {
    if (!hasPledged || !myNation) return [];
    return buildCitizenYieldRows(myNation, grid, hasPledged, myNation, citizenYields).sort((a, b) => b.empire - a.empire);
  }, [hasPledged, myNation, grid, citizenYields, buildCitizenYieldRows]);
}
