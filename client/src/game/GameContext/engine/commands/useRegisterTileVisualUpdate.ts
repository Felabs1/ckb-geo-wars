import { useCallback } from "react";
import type { MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";

type TileVisualFn = (tile: Tile, nations: Record<string, Nation>) => void;

export function useRegisterTileVisualUpdate(tileVisualRef: MutableRefObject<TileVisualFn | null>) {
  return useCallback((fn: TileVisualFn) => {
    tileVisualRef.current = fn;
  }, [tileVisualRef]);
}
