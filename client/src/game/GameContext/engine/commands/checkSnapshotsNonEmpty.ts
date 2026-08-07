import { chainDebug } from "../../../../chain";
import type { ChainTerritorySnapshot } from "../../../../chain";

export function checkSnapshotsNonEmpty(snapshots: ChainTerritorySnapshot[]): boolean {
  if (snapshots.length > 0) return true;
  chainDebug.warn("Grid", "applyChainSnapshots skipped — zero snapshots from indexer");
  return false;
}
