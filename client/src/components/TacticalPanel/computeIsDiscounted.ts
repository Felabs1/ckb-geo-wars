import type { Tile } from "../../game/types";

export function computeIsDiscounted(useChain: boolean, tile: Tile | null, seasonProgress: number): boolean {
  return !useChain && tile?.ownerNation === "Unclaimed" && seasonProgress >= 0.5;
}
