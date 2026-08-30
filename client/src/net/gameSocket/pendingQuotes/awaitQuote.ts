import type { Quote } from "../types";
import { pendingQuotes } from "./state";
import { registerPending } from "./registerPending";
import { QUOTE_TIMEOUT_MS } from "./QUOTE_TIMEOUT_MS";

/** Registers a promise that `resolveQuote`/`rejectQuote` will settle when the
 *  matching server message for `iso` arrives, or that times out on its own. */
export function awaitQuote(iso: string): Promise<Quote> {
  return new Promise<Quote>((resolve, reject) => {
    const timer = setTimeout(() => {
      pendingQuotes.delete(iso);
      reject(new Error("quote request timed out"));
    }, QUOTE_TIMEOUT_MS);
    registerPending(iso, timer, resolve, reject);
  });
}
