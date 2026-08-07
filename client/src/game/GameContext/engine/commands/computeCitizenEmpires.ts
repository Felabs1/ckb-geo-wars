import type { Tile, Citizen } from "../../../types";
import { personalEmpireValue } from "../../../tribute";

export function computeCitizenEmpires(citizens: Citizen[], nation: string, grid: Record<string, Tile>): { citizen: Citizen; empire: number }[] {
  return citizens.map((c) => ({ citizen: c, empire: personalEmpireValue(c.id, nation, grid) }));
}
