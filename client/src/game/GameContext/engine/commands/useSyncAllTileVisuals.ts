import { useCallback } from "react";
import type { MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";

type TileVisualFn = (tile: Tile, nations: Record<string, Nation>) => void;

interface SyncAllTileVisualsDeps {
  tileVisualRef: MutableRefObject<TileVisualFn | null>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
}

export function useSyncAllTileVisuals({ tileVisualRef, gridRef, nationsRef }: SyncAllTileVisualsDeps) {
  return useCallback(() => {
    const fn = tileVisualRef.current;
    if (!fn) return;
    Object.values(gridRef.current).forEach((tile) => {
      if (tile.ownerNation !== "Unclaimed") fn(tile, nationsRef.current);
    });
  }, [tileVisualRef, gridRef, nationsRef]);
}
