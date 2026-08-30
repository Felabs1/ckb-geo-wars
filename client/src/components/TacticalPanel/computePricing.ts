import type { Tile } from "../../game/types";

export function computePricing(tile: Tile | null, getListedPrice: (tile: Tile) => number, getConquestCost: (tile: Tile) => number) {
  return {
    listedPrice: tile ? getListedPrice(tile) : 0,
    conquestCost: tile ? getConquestCost(tile) : 0,
  };
}
