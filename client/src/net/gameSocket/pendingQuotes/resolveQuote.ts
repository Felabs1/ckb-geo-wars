import type { Quote } from "../types";
import { pendingQuotes } from "./state";

/** @returns true if a pending request for `quote.iso` consumed this message. */
export function resolveQuote(quote: Quote): boolean {
  const p = pendingQuotes.get(quote.iso);
  if (!p) return false;
  pendingQuotes.delete(quote.iso);
  p.resolve(quote);
  return true;
}
