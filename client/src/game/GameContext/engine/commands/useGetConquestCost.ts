import { useCallback } from "react";
import type { Tile } from "../../../types";
import { conquestPayment } from "../../../economy";

export function useGetConquestCost(getListedPrice: (tile: Tile) => number) {
  return useCallback((tile: Tile) => conquestPayment(getListedPrice(tile)), [getListedPrice]);
}
