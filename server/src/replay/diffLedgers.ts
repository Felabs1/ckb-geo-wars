import type { LedgerEntry } from "../boardState/index.js";
import { lockHashKey } from "../economy/index.js";

export function diffLedgers(replayed: LedgerEntry[], claimed: LedgerEntry[]): string | null {
  const claimedByKey = new Map(claimed.map((e) => [lockHashKey(e.lock), e.balance]));
  const seen = new Set<string>();
  for (const e of replayed) {
    const key = lockHashKey(e.lock);
    seen.add(key);
    const claimedBalance = claimedByKey.get(key);
    if (claimedBalance === undefined) return `owner ${key} missing from claimed ledger`;
    if (claimedBalance !== e.balance) return `owner ${key} balance mismatch: replayed ${e.balance}, claimed ${claimedBalance}`;
  }
  for (const [key, balance] of claimedByKey) {
    if (!seen.has(key) && balance !== 0n) return `owner ${key} in claimed ledger but not replayed`;
  }
  return null;
}
