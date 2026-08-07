import type { ChainTerritorySnapshot } from "../../../../chain";
import { normalizeMapIso } from "../../../../chain";
import { applySnapshotToTile } from "./applySnapshotToTile";
import { SnapshotGridArgs, SnapshotApplyStats } from "./SnapshotGridArgs";

export function processOneSnapshotTile(tileId: string, snap: ChainTerritorySnapshot, args: SnapshotGridArgs, stats: SnapshotApplyStats): void {
  if (normalizeMapIso(tileId) !== snap.countryIso) return;
  const tile = args.nextGrid[tileId];
  if (!tile) return;
  const prevTile = args.gridBefore[tileId];
  args.nextGrid[tileId] = applySnapshotToTile({ ...args, tile, tileId, prevTile, snap });
  stats.changed = true;
  stats.tilesUpdated += 1;
}
