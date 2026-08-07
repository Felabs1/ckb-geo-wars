import { ccc } from "@ckb-ccc/core";

/** Resolve one winner's identity (CKB address, or an already-computed lock
 *  hash from a prior settlement) to a lock hash. Unresolvable -> null, so the
 *  tile records as unclaimed rather than failing the whole settlement. */
export async function resolveOwnerLockHash(id: string, c: ccc.Client): Promise<string | null> {
  if (!id) return null;
  if (/^0x[0-9a-fA-F]{64}$/.test(id)) return id.toLowerCase();
  try {
    const addr = await ccc.Address.fromString(id, c);
    return addr.script.hash();
  } catch {
    return null;
  }
}
