import { ccc } from "@ckb-ccc/connector-react";
import { Tile } from "../../game/types";
import { ChainTerritorySnapshot } from "./types";
import { chainDebug } from "../debugLog";
import { normalizeMapIso } from "../territoryData";
import { tryResolveCachedOutPoint } from "./tryResolveCachedOutPoint";
import { scanForLiveCell } from "./scanForLiveCell";
import { throwNotLiveYet } from "./throwNotLiveYet";

export async function resolveLiveTerritoryForConquest(client: ccc.Client, tile: Tile, cachedOutPoint?: { txHash: string; index: number }, maxAttempts = 5): Promise<{ snap: ChainTerritorySnapshot; live: ccc.Cell }> {
  const iso = normalizeMapIso(tile.id);
  chainDebug.step("Conquer", `resolveLiveTerritoryForConquest(${tile.name} / ${iso})`);
  if (cachedOutPoint) {
    const cached = await tryResolveCachedOutPoint(client, iso, cachedOutPoint);
    if (cached) return cached;
  }
  const found = await scanForLiveCell(client, tile, iso, maxAttempts);
  return found ?? throwNotLiveYet(tile, iso, maxAttempts);
}
