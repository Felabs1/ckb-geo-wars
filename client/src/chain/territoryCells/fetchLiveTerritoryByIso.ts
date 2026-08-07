import { ccc } from "@ckb-ccc/connector-react";
import { normalizeMapIso } from "../territoryData";
import { chainDebug } from "../debugLog";
import { ChainTerritorySnapshot } from "./types";
import { fetchGeoWarsTerritories } from "./fetchGeoWarsTerritories";

export async function fetchLiveTerritoryByIso(client: ccc.Client, countryIso: string): Promise<ChainTerritorySnapshot | null> {
  const iso = normalizeMapIso(countryIso);
  chainDebug.step("Fetch", `fetchLiveTerritoryByIso(${iso})`);
  const snapshots = await fetchGeoWarsTerritories(client);
  const found = snapshots.find((s) => s.countryIso === iso) ?? null;
  chainDebug.step("Fetch", found ? `found live territory ${iso}` : `no territory for ${iso}`, found ?? {});
  return found;
}
