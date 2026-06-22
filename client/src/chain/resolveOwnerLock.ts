import { ccc } from "@ckb-ccc/connector-react";
import { computeChainConquestBreakdown } from "./chainEconomy";
import { MIN_CELL_CAPACITY } from "./config";
import { buildGeoWarsTypeScript } from "./geoWarsScript";
import { chainDebug } from "./debugLog";
import { isSameLock } from "./walletLabels";

const LOCK_CACHE_KEY = "ckb-geo-wars-lock-scripts";

type LockCache = Record<string, string>;

function readLockCache(): LockCache {
  try {
    const raw = sessionStorage.getItem(LOCK_CACHE_KEY);
    return raw ? (JSON.parse(raw) as LockCache) : {};
  } catch {
    return {};
  }
}

function writeLockCache(cache: LockCache): void {
  sessionStorage.setItem(LOCK_CACHE_KEY, JSON.stringify(cache));
}

/** Cache the user's lock script so we can pay them after conquest away. */
export function cacheUserLockScript(lockHash: string, script: ccc.Script): void {
  const hash = normalizeHash(lockHash);
  const cache = readLockCache();
  cache[hash] = JSON.stringify({
    codeHash: script.codeHash,
    hashType: script.hashType,
    args: script.args,
  });
  writeLockCache(cache);
  chainDebug.step("Cells", "cacheUserLockScript", { lockHash: hash });
}

function normalizeHash(hash: string): string {
  const h = hash.startsWith("0x") ? hash : `0x${hash}`;
  return h.toLowerCase();
}

function scriptFromCache(lockHash: string): ccc.Script | null {
  const cached = readLockCache()[normalizeHash(lockHash)];
  if (!cached) return null;
  try {
    return ccc.Script.from(JSON.parse(cached));
  } catch {
    return null;
  }
}

async function lockFromInputCell(
  client: ccc.Client,
  outPoint: ccc.OutPoint
): Promise<ccc.Script | null> {
  const txHash = outPoint.txHash;
  const res = await client.getTransaction(txHash);
  if (!res?.transaction) return null;
  const idx = Number(outPoint.index);
  const output = res.transaction.outputs[idx];
  return output?.lock ?? null;
}

/**
 * Find a lock script whose blake2b hash matches `ownerLockHash`.
 * Walks the transaction that created the current territory cell and inspects
 * non-territory input locks (the conqueror's JoyID cells).
 */
export async function resolveLockScriptByHash(
  client: ccc.Client,
  ownerLockHash: string,
  territoryCreatingTxHash?: string
): Promise<ccc.Script | null> {
  const target = normalizeHash(ownerLockHash);

  const cached = scriptFromCache(target);
  if (cached && isSameLock(cached.hash(), target)) {
    chainDebug.step("Cells", "resolveLockScriptByHash — cache hit", { target });
    return cached;
  }

  if (!territoryCreatingTxHash) {
    chainDebug.warn("Cells", "resolveLockScriptByHash — no provenance tx", { target });
    return null;
  }

  chainDebug.step("Cells", "resolveLockScriptByHash — scan provenance tx", {
    target,
    territoryCreatingTxHash,
  });

  const res = await client.getTransaction(territoryCreatingTxHash);
  if (!res?.transaction) return null;

  const typeScript = buildGeoWarsTypeScript(0, 0);
  const tx = res.transaction;

  for (const input of tx.inputs) {
    const lock = await lockFromInputCell(client, input.previousOutput);
    if (!lock) continue;
    if (lock.hash().toLowerCase() === target) {
      cacheUserLockScript(target, lock);
      chainDebug.step("Cells", "resolveLockScriptByHash — found in provenance inputs", {
        target,
      });
      return lock;
    }
  }

  for (const output of tx.outputs) {
    if (output.type?.eq(typeScript)) continue;
    const hash = output.lock.hash().toLowerCase();
    if (hash === target) {
      cacheUserLockScript(target, output.lock);
      chainDebug.step("Cells", "resolveLockScriptByHash — found in provenance outputs", {
        target,
      });
      return output.lock;
    }
  }

  chainDebug.warn("Cells", "resolveLockScriptByHash — not found", { target });
  return null;
}

/** Minimum CKB sent to seller on conquest (CKB cell occupancy floor). */
export function sellerOnChainPayoutCapacity(listedShannons: bigint): bigint {
  const payout = computeChainConquestBreakdown(listedShannons).sellerPayoutShannons;
  return payout > MIN_CELL_CAPACITY ? payout : MIN_CELL_CAPACITY;
}
