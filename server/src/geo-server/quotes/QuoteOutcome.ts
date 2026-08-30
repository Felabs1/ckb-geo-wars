import { Reservation } from "./Reservation.js";

export type QuoteOutcome = { ok: true; reservation: Reservation } | { ok: false; reason: string };
