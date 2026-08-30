import { ccc } from "@ckb-ccc/core";
import { LockRef } from "./LockRef.js";

/**
 * Resolve a CKB address to its full lock script — this is what board state
 * v2 stores per owner, instead of v1's bare hash, so a payout can be built
 * directly from the settled board with no transaction scanning.
 *
 * Only an address can produce this; a bare lock hash cannot (that's the
 * whole reason v1's hash-only owners were unpayable). Callers holding only a
 * hash — a v1-era owner, or anything already reduced to `resolveIdentity`'s
 * output — get null here, never a fabricated script.
 */
export async function resolveLock(address: string, c: ccc.Client): Promise<LockRef | null> {
  if (!address) return null;
  try {
    const script = (await ccc.Address.fromString(address, c)).script;
    return { codeHash: script.codeHash, hashType: script.hashType, args: script.args };
  } catch {
    return null;
  }
}
