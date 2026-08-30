import { FIBER_RELAY_URL, INVOICE_CURRENCY } from "./config.js";
import { rpcCall } from "./rpcCall.js";
import { InvoiceData, MintedInvoice } from "./types.js";

interface NewInvoiceResult {
  invoice_address: string;
  invoice: { data: InvoiceData };
}

/**
 * Mint a fresh invoice on the game's receiver node, for an exact amount the
 * SERVER computed (never the client). Goes through the relay's whitelisted
 * `/rpc-receiver` — `new_invoice` is on that whitelist, so this needs no
 * direct access to the receiver node.
 */
export async function newInvoice(amountShannons: bigint, description: string): Promise<MintedInvoice> {
  const result = await rpcCall<NewInvoiceResult>(`${FIBER_RELAY_URL}/rpc-receiver`, "new_invoice", [
    { amount: `0x${amountShannons.toString(16)}`, currency: INVOICE_CURRENCY, description },
  ]);
  const paymentHash = result.invoice.data.payment_hash;
  if (!paymentHash) throw new Error("new_invoice: no payment_hash in response");
  return { invoiceAddress: result.invoice_address, paymentHash };
}
