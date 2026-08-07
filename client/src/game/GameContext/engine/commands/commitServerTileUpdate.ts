import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type TileVisualFn = (tile: Tile, nations: Record<string, Nation>) => void;

export function commitServerTileUpdate(nextGrid: Record<string, Tile>, updated: Tile, gridRef: MutableRefObject<Record<string, Tile>>, setGrid: Dispatch<SetStateAction<Record<string, Tile>>>, nations: Record<string, Nation>, applySuperpowers: ApplySuperpowersFn, tileVisualRef: MutableRefObject<TileVisualFn | null>): void {
  gridRef.current = nextGrid;
  setGrid(nextGrid);
  applySuperpowers(nextGrid, nations);
  tileVisualRef.current?.(updated, nations);
}
