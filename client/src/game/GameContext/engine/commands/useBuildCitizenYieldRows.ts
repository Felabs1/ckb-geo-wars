import { useCallback } from "react";
import type { Tile, CitizenYieldRow, Citizen } from "../../../types";
import { computeCitizenEmpires } from "./computeCitizenEmpires";
import { buildYieldRow } from "./buildYieldRow";

type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];

export function useBuildCitizenYieldRows(getCitizensOfNation: GetCitizensFn) {
  return useCallback((nation: string, grid: Record<string, Tile>, pledged: boolean, playerNation: string, yields: Record<string, number>): CitizenYieldRow[] => {
    const withEmpire = computeCitizenEmpires(getCitizensOfNation(nation, pledged, playerNation), nation, grid);
    const totalEmpire = withEmpire.reduce((sum, e) => sum + e.empire, 0);
    return withEmpire.map(({ citizen: c, empire }) => buildYieldRow(c, nation, empire, totalEmpire, yields));
  }, [getCitizensOfNation]);
}
