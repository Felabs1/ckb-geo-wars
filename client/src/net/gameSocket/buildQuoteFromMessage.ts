import type { Quote } from "./types";
import type { RawServerMessage } from "./parseServerMessage";

/** @returns null if the message is missing a field a real quote always has. */
export function buildQuoteFromMessage(msg: RawServerMessage): Quote | null {
  if (!msg.iso || !msg.priceShannons || !msg.invoice || !msg.paymentHash || !msg.expiresAt) return null;
  return {
    iso: msg.iso,
    priceShannons: BigInt(msg.priceShannons),
    invoice: msg.invoice,
    paymentHash: msg.paymentHash,
    expiresAt: msg.expiresAt,
  };
}
