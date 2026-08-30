import { ccc } from "@ckb-ccc/core";
import { resolveLock } from "./resolveLock.js";

const LOCK_HASH_RE = /^0x[0-9a-fA-F]{64}$/;

/**
 * Resolve a CKB address OR an already-computed lock hash to the canonical
 * lock hash — the one identity form both the live board and the settled
 * board agree on. A lock hash can't be turned back into an address, so this
 * is the only direction that works; everything that tracks "who owns this
 * tile" must store this form, never the raw address.
 *
 * Unresolvable input -> null (caller treats as anonymous/unclaimed rather
 * than failing outright).
 */
export async function resolveIdentity(addressOrHash: string, c: ccc.Client): Promise<string | null> {
  if (!addressOrHash) return null;
  if (LOCK_HASH_RE.test(addressOrHash)) return addressOrHash.toLowerCase();
  const lock = await resolveLock(addressOrHash, c);
  return lock ? ccc.Script.from(lock).hash() : null;
}
