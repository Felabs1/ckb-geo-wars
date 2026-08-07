import { DecodedTerritoryCell, normalizeMapIso } from "../territoryData";
import { ScanStats } from "./ScanStats";

export function extractCellIso(decoded: DecodedTerritoryCell, stats: ScanStats): string | null {
  const iso = normalizeMapIso(decoded.countryIso || "");
  if (!iso) stats.skippedIso += 1;
  return iso || null;
}
