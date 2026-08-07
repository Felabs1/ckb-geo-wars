import type { ChainTerritorySnapshot } from "../../../../chain";
import type { MutableRefObject } from "react";
import { SnapshotGridArgs, SnapshotApplyStats } from "./SnapshotGridArgs";
import { applySnapshotToMatchingTiles } from "./applySnapshotToMatchingTiles";
import { isSupersededBySettledBoard } from "./isSupersededBySettledBoard";

export function applyAllSnapshots(snapshots: ChainTerritorySnapshot[], settledIsosRef: MutableRefObject<Set<string>>, args: SnapshotGridArgs): SnapshotApplyStats {
  const stats: SnapshotApplyStats = { changed: false, tilesUpdated: 0 };
  snapshots.forEach((snap) => {
    if (!isSupersededBySettledBoard(snap.countryIso, settledIsosRef)) applySnapshotToMatchingTiles(snap, args, stats);
  });
  return stats;
}
