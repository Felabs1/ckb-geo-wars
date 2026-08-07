import { useCallback } from "react";
import type { RefObject } from "react";
import type { Tile } from "../../../types";
import { effectiveListedPrice } from "../../../economy";

export function useGetListedPrice(seasonProgressRef: RefObject<number>) {
  return useCallback((tile: Tile) => effectiveListedPrice(tile, seasonProgressRef.current), [seasonProgressRef]);
}
