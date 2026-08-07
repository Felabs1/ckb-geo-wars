import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { ChainTerritorySnapshot } from "./types";
import { decodeCachedCell } from "./decodeCachedCell";
import { warnStaleCache } from "./warnStaleCache";
import { toChainSnapshot } from "./toChainSnapshot";

/** Fast path: read the cell we already know the outpoint of, instead of scanning every Geo-Wars cell on chain. */
export async function tryResolveCachedOutPoint(client: ccc.Client, iso: string, cachedOutPoint: { txHash: string; index: number }): Promise<{ snap: ChainTerritorySnapshot; live: ccc.Cell } | null> {
  const live = await client.getCellLive(cachedOutPoint, true, true);
  const decoded = live && decodeCachedCell(live);
  if (!live || !decoded) return warnStaleCache(cachedOutPoint);
  chainDebug.step("Conquer", "resolved via cached outPoint (no scan)", cachedOutPoint);
  return { snap: toChainSnapshot(iso, cachedOutPoint, decoded), live };
}
