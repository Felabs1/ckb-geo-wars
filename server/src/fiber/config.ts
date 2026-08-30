/**
 * Where the game's Fiber (fnn) node lives.
 *
 * TWO URLS, DELIBERATELY SEPARATE:
 *
 * - RELAY_URL proxies a *whitelisted* subset of the receiver node's RPC
 *   (`new_invoice`, `parse_invoice`). Minting works through it. Checking
 *   whether an invoice was actually PAID does not — `get_invoice` is not on
 *   that whitelist, and the relay belongs to the Fikey deployment, which we
 *   do not modify.
 *
 * - RECEIVER_URL is the fnn node's own RPC, reachable only if this server is
 *   deployed with network access to it. Set it and payment verification turns
 *   on. Leave it unset and the server can issue invoices but cannot prove any
 *   of them were settled — see requirePaymentVerification().
 */
export const FIBER_RELAY_URL =
  process.env.GEO_FIBER_RELAY_URL ?? "https://157.230.48.69.sslip.io";

/** Direct fnn RPC. Unset = no payment verification. */
export const FIBER_RECEIVER_URL = process.env.GEO_FIBER_RECEIVER_URL ?? null;

/** Fiber testnet CKB. */
export const INVOICE_CURRENCY = "Fibt";

export function paymentVerificationEnabled(): boolean {
  return FIBER_RECEIVER_URL !== null;
}
