import { ccc } from "@ckb-ccc/connector-react";
import { buildGeoWarsTypeScript } from "../geoWarsScript";
import { chainDebug } from "../debugLog";
import { ChainTerritorySnapshot } from "./types";
import { ScanStats } from "./ScanStats";
import { scanAllCells } from "./scanAllCells";
import { logAndReturnSnapshots } from "./logAndReturnSnapshots";

export async function fetchGeoWarsTerritories(client: ccc.Client): Promise<ChainTerritorySnapshot[]> {
  chainDebug.step("Fetch", "fetchGeoWarsTerritories start");
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const byIso = new Map<string, ChainTerritorySnapshot>();
  const stats: ScanStats = { scanned: 0, skippedNoData: 0, skippedDecode: 0, skippedIso: 0 };
  await scanAllCells(client, typeScript, byIso, stats);
  return logAndReturnSnapshots(byIso, stats);
}
