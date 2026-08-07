import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;

export function commitGridUpdate(nextGrid: Record<string, Tile>, gridRef: MutableRefObject<Record<string, Tile>>, setGrid: Dispatch<SetStateAction<Record<string, Tile>>>, nations: Record<string, Nation>, applySuperpowers: ApplySuperpowersFn, syncAllTileVisuals: () => void): void {
  gridRef.current = nextGrid;
  setGrid(nextGrid);
  applySuperpowers(nextGrid, nations);
  syncAllTileVisuals();
}
