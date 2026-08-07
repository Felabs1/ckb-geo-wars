import { ChainTerritorySnapshot } from "./types";
import { chainDebug } from "../debugLog";

/** Prefer a conquered snapshot over an unclaimed one for the same ISO; otherwise last-write-wins. */
export function dedupeSnapshot(byIso: Map<string, ChainTerritorySnapshot>, iso: string, snap: ChainTerritorySnapshot): void {
  const prev = byIso.get(iso);
  if (prev && !prev.isUnclaimed && snap.isUnclaimed) return;
  if (prev && prev.isUnclaimed && !snap.isUnclaimed) {
    chainDebug.step("Fetch", `dedupe ${iso}: prefer conquered over unclaimed`);
  }
  byIso.set(iso, snap);
}
