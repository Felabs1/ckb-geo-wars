import type { Tile, Nation } from "../../../types";
import type { ConquestBreakdown } from "../../../economy";

export function computeUpdatedTile(tile: Tile, buyerId: string, buyerNation: string, nations: Record<string, Nation>, breakdown: ConquestBreakdown): Tile {
  const nationColor = nations[buyerNation]?.color ?? tile.color;
  return { ...tile, ownerId: buyerId, ownerNation: buyerNation, color: nationColor, price: breakdown.payment };
}
