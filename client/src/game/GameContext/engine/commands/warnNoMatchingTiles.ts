import type { ChainTerritorySnapshot } from "../../../../chain";
import { chainDebug } from "../../../../chain";

export function warnNoMatchingTiles(snapshots: ChainTerritorySnapshot[]): void {
  chainDebug.warn("Grid", "applyChainSnapshots — no matching map tiles for chain ISO codes", { chainIsos: snapshots.map((s) => s.countryIso) });
}
