import { Reservation } from "./Reservation.js";

/** One live reservation per tile — the reservation itself is the item-23
 *  anti-race mechanism: a second quote for the same tile is refused outright
 *  (see createQuote.ts) instead of racing on a stale price. */
export const reservations = new Map<string, Reservation>();
