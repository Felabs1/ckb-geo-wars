import type { Quote } from "../types";

export interface PendingQuote {
  resolve: (q: Quote) => void;
  reject: (e: Error) => void;
}

/** One in-flight `requestQuote` call per tile. Module-level like the server's
 *  reservation map — this app only ever has one live socket at a time. */
export const pendingQuotes = new Map<string, PendingQuote>();
