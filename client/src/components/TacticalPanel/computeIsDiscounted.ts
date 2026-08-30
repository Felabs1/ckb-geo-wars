import type { Tile } from "../../game/types";

export function computeIsDiscounted(tile: Tile | null, seasonProgress: number): boolean {
  return tile?.ownerNation === "Unclaimed" && seasonProgress >= 0.5;
}
