import { pendingQuotes } from "./state";

/** @returns true if a pending request for `iso` consumed this rejection —
 *  the caller should then swallow the generic `rejected` event instead of
 *  also surfacing it as a toast. */
export function rejectQuote(iso: string, reason: string): boolean {
  const p = pendingQuotes.get(iso);
  if (!p) return false;
  pendingQuotes.delete(iso);
  p.reject(new Error(reason));
  return true;
}
