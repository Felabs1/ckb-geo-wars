/** Game-unit CKB price (float) -> shannons — the one place a float ever
 *  becomes the bigint everything downstream (quoting, replay, settlement)
 *  agrees on. Applied BEFORE conquestPrice, never after, so a live quote and
 *  a later replay compute the exact same markup from the exact same base. */
export function priceToShannons(priceCkb: number): bigint {
  return BigInt(Math.round(priceCkb * 100_000_000));
}
