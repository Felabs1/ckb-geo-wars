import type { Tile } from "../../../types";
import type { ApplySnapshotToTileArgs } from "./applySnapshotToTile";

export interface SnapshotGridArgs extends Omit<ApplySnapshotToTileArgs, "tile" | "tileId" | "prevTile" | "snap"> {
  nextGrid: Record<string, Tile>;
  gridBefore: Record<string, Tile>;
}

export interface SnapshotApplyStats {
  changed: boolean;
  tilesUpdated: number;
}
