import type { Quote } from "../../../../net/gameSocket";
import { fikey } from "../../../../fikey/session";

export async function payQuote(quote: Quote): Promise<void> {
  const amountCkb = Number(quote.priceShannons) / 100_000_000;
  const res = await fikey.pay({ invoice: quote.invoice, amountCkb });
  if (!res.ok) throw new Error(res.error ?? "payment failed");
}
