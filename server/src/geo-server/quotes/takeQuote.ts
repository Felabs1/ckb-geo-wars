import { reservations } from "./state.js";
import { findLiveReservation } from "./findLiveReservation.js";
import { Reservation } from "./Reservation.js";

/** Consume a reservation for the conquer step — the caller must supply the
 *  exact paymentHash it was quoted, so a stale or foreign reservation can't
 *  be reused. Removed on match so it can't be spent twice. */
export function takeQuote(iso: string, playerId: string, paymentHash: string): Reservation | undefined {
  const r = findLiveReservation(iso);
  if (!r || r.playerId !== playerId || r.paymentHash !== paymentHash) return undefined;
  reservations.delete(iso);
  return r;
}
