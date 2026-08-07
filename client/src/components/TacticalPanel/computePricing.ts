import type { Tile } from "../../game/types";
import { computeListedPrice } from "./computeListedPrice";
import { computeConquestCost } from "./computeConquestCost";

export function computePricing(tile: Tile | null, isSimulating: boolean, getListedPrice: (tile: Tile) => number, getConquestCost: (tile: Tile) => number) {
  const isOnChain = Boolean(tile?.chain);
  const useChain = isSimulating && isOnChain;
  const listedPrice = computeListedPrice(tile, useChain, getListedPrice);
  const conquestCost = computeConquestCost(tile, useChain, getConquestCost);
  return { isOnChain, useChain, listedPrice, conquestCost };
}
