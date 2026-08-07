import type { Tile } from "../../game/types";

export function computeListedPrice(tile: Tile | null, useChain: boolean, getListedPrice: (tile: Tile) => number): number | bigint {
  if (!tile) return 0;
  return useChain ? tile.chain!.listedPriceShannons : getListedPrice(tile);
}
