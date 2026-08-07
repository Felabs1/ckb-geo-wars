import { ChainTerritorySnapshot } from "./types";
import { ScanStats } from "./ScanStats";
import { chainDebug } from "../debugLog";

export function logAndReturnSnapshots(byIso: Map<string, ChainTerritorySnapshot>, stats: ScanStats): ChainTerritorySnapshot[] {
  const snapshots = Array.from(byIso.values());
  chainDebug.step("Fetch", "fetchGeoWarsTerritories done", { ...stats, uniqueTerritories: snapshots.length, isos: snapshots.map((s) => s.countryIso) });
  return snapshots;
}
