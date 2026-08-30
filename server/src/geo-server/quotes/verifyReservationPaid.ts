import { paymentVerificationEnabled, waitForPaid } from "../../fiber/index.js";
import { Reservation } from "./Reservation.js";
import { PAYMENT_WAIT_TIMEOUT_MS, PAYMENT_WAIT_INTERVAL_MS } from "./constants.js";

export type PaymentCheck = { ok: true } | { ok: false; reason: string };

/**
 * Tier 1b (GEO_FIBER_RECEIVER_URL set): poll the receiver node directly and
 * require the invoice actually reached "Paid" before the conquest applies.
 * This is the only mode that closes the free-conquest hole completely.
 *
 * Tier 1a (unset): the fikey relay does not expose `get_invoice`, and fikey
 * is a frozen dependency — so there is no way to confirm payment without
 * direct receiver access. A holder of a genuine paymentHash from `createQuote`
 * still passes this check unconditionally. That is a real, documented gap:
 * see server/DEPLOY.md and the mainnet checklist. It is loud in the log on
 * purpose so it can't be missed in production.
 */
export async function verifyReservationPaid(r: Reservation): Promise<PaymentCheck> {
  if (!paymentVerificationEnabled()) {
    console.warn(
      `[quote] UNVERIFIED payment accepted for iso=${r.iso} paymentHash=${r.paymentHash} — ` +
        "GEO_FIBER_RECEIVER_URL not set, cannot confirm this invoice was ever paid"
    );
    return { ok: true };
  }
  const status = await waitForPaid(r.paymentHash, {
    timeoutMs: PAYMENT_WAIT_TIMEOUT_MS,
    intervalMs: PAYMENT_WAIT_INTERVAL_MS,
  });
  if (status !== "Paid") return { ok: false, reason: `payment not confirmed (status=${status})` };
  return { ok: true };
}
