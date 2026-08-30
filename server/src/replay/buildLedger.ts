import type { LedgerEntry, StateTile } from "../boardState/index.js";
import { lockHashKey } from "../economy/index.js";

/**
 * Finalizes a replay's balances into an encodable ledger: every owner ever
 * credited, PLUS every current tile owner not already present (at zero) —
 * a tile owner must never be missing from the ledger, or their tile's
 * owner_idx would have nothing to point at (see boardState/v2/ownerIndexOf.ts).
 */
export function buildLedger(tiles: StateTile[], balances: Map<string, LedgerEntry>): LedgerEntry[] {
  const merged = new Map(balances);
  for (const t of tiles) {
    if (!t.owner) continue;
    const key = lockHashKey(t.owner);
    if (!merged.has(key)) merged.set(key, { lock: t.owner, balance: 0n });
  }
  return [...merged.values()];
}
