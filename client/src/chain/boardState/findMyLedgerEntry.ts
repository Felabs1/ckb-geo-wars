import { LedgerEntry } from "./types";

/** My accrued balance, if any — always finds nothing until the server starts
 *  crediting the ledger (a later phase); wired up now so the display code
 *  doesn't need a format change when that lands. */
export function findMyLedgerEntry(ledger: LedgerEntry[], myLockHash: string | null): LedgerEntry | null {
  if (!myLockHash) return null;
  return ledger.find((e) => e.lockHash.toLowerCase() === myLockHash.toLowerCase()) ?? null;
}
