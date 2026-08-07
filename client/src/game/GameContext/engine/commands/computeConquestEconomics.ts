import type { Tile, Nation } from "../../../types";
import { computeConquestBreakdown, computeTopSuperpowers, effectiveListedPrice } from "../../../economy";
import { computeUpdatedTile } from "./computeUpdatedTile";
import { ConquestEconomics } from "./ConquestEconomics";

export function computeConquestEconomics(tile: Tile, buyerId: string, buyerNation: string, gridBefore: Record<string, Tile>, nations: Record<string, Nation>, seasonProgress: number): ConquestEconomics {
  const nationNames = Object.keys(nations);
  const hotspotsBefore = computeTopSuperpowers(gridBefore, nationNames);
  const listedPrice = effectiveListedPrice(tile, seasonProgress);
  const breakdown = computeConquestBreakdown(listedPrice);
  const updatedTile = computeUpdatedTile(tile, buyerId, buyerNation, nations, breakdown);
  const gridAfter = { ...gridBefore, [tile.id]: updatedTile };
  const hotspotsAfter = computeTopSuperpowers(gridAfter, nationNames);
  return { gridBefore, gridAfter, hotspotsBefore, hotspotsAfter, breakdown, updatedTile, oldOwnerId: tile.ownerId, victimNation: tile.ownerNation, listedPrice };
}
