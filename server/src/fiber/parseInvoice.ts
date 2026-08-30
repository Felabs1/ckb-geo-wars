import { FIBER_RELAY_URL } from "./config.js";
import { rpcCall } from "./rpcCall.js";
import { InvoiceData, ParsedInvoice } from "./types.js";

interface ParseInvoiceResult {
  invoice: { amount: string | null; data: InvoiceData };
}

/** Decode an invoice address via the node's own `parse_invoice` — also on the
 *  relay whitelist, so this works without direct receiver-node access. */
export async function parseInvoice(invoice: string): Promise<ParsedInvoice> {
  const result = await rpcCall<ParseInvoiceResult>(`${FIBER_RELAY_URL}/rpc-receiver`, "parse_invoice", [
    { invoice },
  ]);
  const paymentHash = result.invoice.data.payment_hash;
  if (!paymentHash) throw new Error("parse_invoice: no payment_hash in response");
  return {
    paymentHash,
    // amount is hex-encoded u128 shannons on this RPC (confirmed against fnn
    // source by the Fikey team) — 0x-prefixed either way, default to 0 if unset.
    amountShannons: result.invoice.amount ? BigInt(result.invoice.amount) : 0n,
  };
}
