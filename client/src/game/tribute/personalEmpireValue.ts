import { Tile } from "../types";

export function personalEmpireValue(citizenId: string, pledgedNation: string, grid: Record<string, Tile>): number {
  return Object.values(grid)
    .filter((t) => t.ownerId === citizenId && t.ownerNation === pledgedNation)
    .reduce((sum, t) => sum + t.price, 0);
}
