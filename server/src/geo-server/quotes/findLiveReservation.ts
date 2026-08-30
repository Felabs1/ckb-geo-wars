import { reservations } from "./state.js";
import { Reservation } from "./Reservation.js";

/** The tile's current reservation, or undefined if none or expired (an
 *  expired entry is dropped here so the map doesn't grow unbounded). */
export function findLiveReservation(iso: string): Reservation | undefined {
  const r = reservations.get(iso);
  if (!r) return undefined;
  if (Date.now() > r.expiresAt) {
    reservations.delete(iso);
    return undefined;
  }
  return r;
}
