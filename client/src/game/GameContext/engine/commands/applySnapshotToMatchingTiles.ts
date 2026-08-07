import type { ChainTerritorySnapshot } from "../../../../chain";
import { SnapshotGridArgs, SnapshotApplyStats } from "./SnapshotGridArgs";
import { processOneSnapshotTile } from "./processOneSnapshotTile";

export function applySnapshotToMatchingTiles(snap: ChainTerritorySnapshot, args: SnapshotGridArgs, stats: SnapshotApplyStats): void {
  Object.keys(args.nextGrid).forEach((tileId) => processOneSnapshotTile(tileId, snap, args, stats));
}
