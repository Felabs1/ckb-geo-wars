import { conquestPaymentShannons } from "../../chain";
import type { Tile } from "../../game/types";

export function computeConquestCost(tile: Tile | null, useChain: boolean, getConquestCost: (tile: Tile) => number): number | bigint {
  if (!tile) return 0;
  return useChain ? conquestPaymentShannons(tile.chain!.listedPriceShannons) : getConquestCost(tile);
}
