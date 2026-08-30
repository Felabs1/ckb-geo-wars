import { WebSocket } from "ws";
import { ClientInfo, ParsedMessage } from "./types.js";
import { resolveConquest } from "./resolveConquest.js";
import { sendConquestRejected } from "./sendConquestRejected.js";
import { broadcastConquest } from "./broadcastConquest.js";
import { takeQuote, verifyReservationPaid } from "./quotes/index.js";
import { appendEntry } from "./roundLog/index.js";

/**
 * A conquest must reference a live quote by its exact paymentHash — the price
 * is server-computed (createQuote) and, when GEO_FIBER_RECEIVER_URL is
 * configured, actually confirmed paid (verifyReservationPaid) before the
 * board changes. A bare `{t:"conquer"}` with no paymentHash — the entire
 * request shape a modified client used to be able to send for a free
 * conquest — is rejected outright.
 *
 * A successful conquest is recorded to the round log with the reservation's
 * own priceShannons — the exact amount createQuote minted and the client
 * paid, not a value recomputed here that could drift from it.
 */
export async function handleConquer(ws: WebSocket, player: ClientInfo, msg: ParsedMessage): Promise<void> {
  const iso = msg.iso ?? "";
  if (!msg.paymentHash) return sendConquestRejected(ws, player, iso, "no payment reference — request a quote first");

  const reservation = takeQuote(iso, player.id, msg.paymentHash);
  if (!reservation) return sendConquestRejected(ws, player, iso, "quote expired or invalid — request a new one");

  const paid = await verifyReservationPaid(reservation);
  if (!paid.ok) return sendConquestRejected(ws, player, iso, paid.reason);

  const nation = msg.nation ?? player.nation ?? "";
  const result = resolveConquest(player, iso, nation);
  if (!result.ok) return sendConquestRejected(ws, player, iso, result.reason);

  appendEntry({
    ts: Date.now(),
    iso,
    buyerLock: player.lock ?? null,
    nation,
    amountShannons: reservation.priceShannons,
    paymentHash: reservation.paymentHash,
  });
  broadcastConquest(player, iso, result);
}
