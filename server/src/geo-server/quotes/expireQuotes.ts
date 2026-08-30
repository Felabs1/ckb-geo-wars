import { reservations } from "./state.js";

/** Periodic sweep so abandoned reservations (a player who quoted and never
 *  paid) don't sit in memory past their expiry. */
export function expireQuotes(): void {
  const now = Date.now();
  for (const [iso, r] of reservations) {
    if (now > r.expiresAt) reservations.delete(iso);
  }
}
