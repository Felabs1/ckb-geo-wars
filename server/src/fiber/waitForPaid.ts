import { getInvoice } from "./getInvoice.js";
import { InvoiceStatus } from "./types.js";

export interface WaitForPaidOptions {
  timeoutMs: number;
  intervalMs: number;
}

/** Poll `get_invoice` until the invoice reaches a terminal status or the
 *  timeout elapses. Returns the last observed status either way. */
export async function waitForPaid(paymentHash: string, opts: WaitForPaidOptions): Promise<InvoiceStatus> {
  const deadline = Date.now() + opts.timeoutMs;
  let last: InvoiceStatus = "Open";
  while (Date.now() < deadline) {
    last = await getInvoice(paymentHash);
    if (last === "Paid" || last === "Cancelled" || last === "Expired") return last;
    await new Promise((r) => setTimeout(r, opts.intervalMs));
  }
  return last;
}
