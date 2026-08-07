import { TerritoryData } from "./types";
import { TERRITORY_DATA_LEN, ISO_SUFFIX_OFFSET } from "./constants";
import { encodeTerritory } from "./encodeTerritory";
import { normalizeMapIso } from "./normalizeMapIso";

export function encodeTerritoryCellData(data: TerritoryData, countryIso: string): Uint8Array {
  const base = encodeTerritory(data);
  const iso = new TextEncoder().encode(normalizeMapIso(countryIso));
  const out = new Uint8Array(TERRITORY_DATA_LEN + iso.length);
  out.set(base, 0);
  out.set(iso, ISO_SUFFIX_OFFSET);
  return out;
}
