import { ccc } from "@ckb-ccc/connector-react";
import { normalizeHash } from "./normalizeHash";
import { checkLockCache } from "./checkLockCache";
import { cacheUserLockScript } from "./cacheUserLockScript";
import { guardProvenanceTx } from "./guardProvenanceTx";
import { findLockInProvenanceTx } from "./findLockInProvenanceTx";

/**
 * Find a lock script whose blake2b hash matches `ownerLockHash`.
 * Walks the transaction that created the current territory cell and inspects
 * non-territory input locks (the conqueror's JoyID cells).
 */
export async function resolveLockScriptByHash(client: ccc.Client, ownerLockHash: string, territoryCreatingTxHash?: string): Promise<ccc.Script | null> {
  const target = normalizeHash(ownerLockHash);
  const cached = checkLockCache(target);
  if (cached) return cached;
  if (!guardProvenanceTx(territoryCreatingTxHash, target)) return null;
  const found = await findLockInProvenanceTx(client, territoryCreatingTxHash, target);
  if (found) cacheUserLockScript(target, found);
  return found;
}
