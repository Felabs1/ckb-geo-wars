import { WebSocket } from "ws";
import { Reservation } from "./quotes/index.js";
import { send } from "./send.js";

/** `priceShannons` is a bigint — JSON.stringify can't serialize those, so it
 *  crosses the wire as a decimal string; the client turns it back into a
 *  bigint before comparing amounts. */
export function sendQuote(ws: WebSocket, r: Reservation): void {
  send(ws, {
    t: "quote",
    iso: r.iso,
    priceShannons: r.priceShannons.toString(),
    invoice: r.invoice,
    paymentHash: r.paymentHash,
    expiresAt: r.expiresAt,
  });
}
