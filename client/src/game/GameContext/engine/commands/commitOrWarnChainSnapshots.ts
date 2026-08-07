import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import type { ChainTerritorySnapshot } from "../../../../chain";
import { chainDebug } from "../../../../chain";
import { SnapshotApplyStats } from "./SnapshotGridArgs";
import { warnNoMatchingTiles } from "./warnNoMatchingTiles";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;

export interface CommitChainSnapshotsDeps {
  gridRef: MutableRefObject<Record<string, Tile>>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  nations: Record<string, Nation>;
  applySuperpowers: ApplySuperpowersFn;
  syncAllTileVisuals: () => void;
}

export function commitOrWarnChainSnapshots(nextGrid: Record<string, Tile>, stats: SnapshotApplyStats, snapshots: ChainTerritorySnapshot[], deps: CommitChainSnapshotsDeps): void {
  if (!stats.changed) return warnNoMatchingTiles(snapshots);
  chainDebug.step("Grid", "applyChainSnapshots applied", { tilesUpdated: stats.tilesUpdated });
  deps.gridRef.current = nextGrid;
  deps.setGrid(nextGrid);
  deps.applySuperpowers(nextGrid, deps.nations);
  deps.syncAllTileVisuals();
}
