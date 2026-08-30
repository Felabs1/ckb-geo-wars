/** How long a minted quote holds its tile before another player may quote it. */
export const RESERVATION_TTL_MS = 10_000;

/** How long to poll `get_invoice` for a Paid status before giving up. */
export const PAYMENT_WAIT_TIMEOUT_MS = 8_000;
export const PAYMENT_WAIT_INTERVAL_MS = 500;
