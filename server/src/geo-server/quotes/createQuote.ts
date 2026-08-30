import { newInvoice, parseInvoice } from "../../fiber/index.js";
import { getConquestContext } from "../getConquestContext.js";
import { conquestPrice, priceToShannons } from "../../economy/index.js";
import { reservations } from "./state.js";
import { findLiveReservation } from "./findLiveReservation.js";
import { RESERVATION_TTL_MS } from "./constants.js";
import { QuoteOutcome } from "./QuoteOutcome.js";

/**
 * Mint an authoritative price + invoice for one tile and hold it for one
 * player. The server computes the price — a client can no longer assert its
 * own — and the reservation gives item-23's "told before paying" behavior: a
 * second player quoting the same tile is refused immediately rather than
 * racing on a price that's about to change.
 */
export async function createQuote(iso: string, nation: string, playerId: string): Promise<QuoteOutcome> {
  const existing = findLiveReservation(iso);
  if (existing && existing.playerId !== playerId) {
    return { ok: false, reason: "tile is being conquered by someone else — try again in a moment" };
  }

  // Bigint from here on, in the exact order replay uses (see
  // replay/chargeConquest.ts) — a float multiply here would risk a live
  // quote disagreeing with what a later replay recomputes for this tile.
  const { listedPrice } = getConquestContext(iso);
  const priceShannons = conquestPrice(priceToShannons(listedPrice));
  const description = `geo-wars conquer ${iso}`;

  const minted = await newInvoice(priceShannons, description);
  // Self-check: re-decode our own freshly-minted invoice and require it says
  // what we asked for. Catches a relay/receiver mismatch at mint time instead
  // of at charge time.
  const parsed = await parseInvoice(minted.invoiceAddress);
  if (parsed.paymentHash !== minted.paymentHash || parsed.amountShannons !== priceShannons) {
    return { ok: false, reason: "invoice mint did not round-trip — try again" };
  }

  const reservation = {
    iso,
    nation,
    playerId,
    priceShannons,
    invoice: minted.invoiceAddress,
    paymentHash: minted.paymentHash,
    expiresAt: Date.now() + RESERVATION_TTL_MS,
  };
  reservations.set(iso, reservation);
  return { ok: true, reservation };
}
