/** `data.payment_hash` inside fnn's `CkbInvoice` — 0x-prefixed Hash256. */
export interface InvoiceData {
  payment_hash?: string;
}

/** What `new_invoice` hands back, minus the fields we don't use. */
export interface MintedInvoice {
  invoiceAddress: string;
  paymentHash: string;
}

export interface ParsedInvoice {
  paymentHash: string;
  amountShannons: bigint;
}

/** fnn invoice lifecycle. Only "Paid" means the money arrived. */
export type InvoiceStatus = "Open" | "Cancelled" | "Expired" | "Received" | "Paid";
