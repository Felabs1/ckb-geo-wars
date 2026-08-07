import type { Tile, Nation } from "../../game/types";

export function computeOwnerColor(tile: Tile | null, nations: Record<string, Nation>): string {
  if (!tile || tile.ownerNation === "Unclaimed") return "#cbd5e1";
  return nations[tile.ownerNation]?.color ?? "#cbd5e1";
}
