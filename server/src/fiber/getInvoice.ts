import { FIBER_RECEIVER_URL } from "./config.js";
import { rpcCall } from "./rpcCall.js";
import { InvoiceStatus } from "./types.js";

interface GetInvoiceResult {
  status: InvoiceStatus;
}

/**
 * Ask the fnn receiver node directly whether an invoice was paid.
 *
 * `get_invoice` is NOT on the Fikey relay's whitelist (only `new_invoice` and
 * `parse_invoice` are, and we do not modify the relay) — so this requires
 * `GEO_FIBER_RECEIVER_URL` to point at network the receiver node itself.
 * Callers must check `paymentVerificationEnabled()` first.
 */
export async function getInvoice(paymentHash: string): Promise<InvoiceStatus> {
  if (!FIBER_RECEIVER_URL) {
    throw new Error("getInvoice: GEO_FIBER_RECEIVER_URL not configured");
  }
  const result = await rpcCall<GetInvoiceResult>(FIBER_RECEIVER_URL, "get_invoice", [{ payment_hash: paymentHash }]);
  return result.status;
}
