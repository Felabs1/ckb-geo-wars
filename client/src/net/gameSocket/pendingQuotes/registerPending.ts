import type { Quote } from "../types";
import { pendingQuotes } from "./state";

/** Wires one pending-quote entry's resolve/reject to clear its timeout too. */
export function registerPending(iso: string, timer: ReturnType<typeof setTimeout>, resolve: (q: Quote) => void, reject: (e: Error) => void): void {
  pendingQuotes.set(iso, {
    resolve: (q) => { clearTimeout(timer); resolve(q); },
    reject: (e) => { clearTimeout(timer); reject(e); },
  });
}
