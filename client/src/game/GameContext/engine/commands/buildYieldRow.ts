import type { Citizen, CitizenYieldRow } from "../../../types";

export function buildYieldRow(c: Citizen, nation: string, empire: number, totalEmpire: number, yields: Record<string, number>): CitizenYieldRow {
  return {
    citizenId: c.id, label: c.label, pledgedNation: nation, empire,
    sharePct: totalEmpire > 0 ? (empire / totalEmpire) * 100 : 0,
    lifetimeYield: yields[c.id] ?? 0, isPlayer: c.id === "You",
  };
}
