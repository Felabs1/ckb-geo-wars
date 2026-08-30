import type { GameSocketEvents } from "./types";
import type { RawServerMessage } from "./parseServerMessage";
import { dispatchServerEvent } from "./dispatchServerEvent";
import { buildQuoteFromMessage } from "./buildQuoteFromMessage";
import { resolveQuote, rejectQuote } from "./pendingQuotes";

/** A "quote" or "rejected" message that matches a pending `requestQuote()`
 *  is consumed here instead of reaching the generic event handlers, so a
 *  quote failure surfaces as a promise rejection, not also as a toast. */
export function routeIncomingMessage(events: Partial<GameSocketEvents>, msg: RawServerMessage): void {
  if (msg.t === "quote") {
    const quote = buildQuoteFromMessage(msg);
    if (quote && resolveQuote(quote)) return;
  }
  if (msg.t === "rejected" && msg.iso && rejectQuote(msg.iso, msg.reason ?? "rejected")) return;
  dispatchServerEvent(events, msg);
}
