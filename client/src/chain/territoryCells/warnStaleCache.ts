import { chainDebug } from "../debugLog";

export function warnStaleCache(cachedOutPoint: { txHash: string; index: number }): null {
  chainDebug.warn("Conquer", "cached outPoint stale/spent — falling back to scan", cachedOutPoint);
  return null;
}
