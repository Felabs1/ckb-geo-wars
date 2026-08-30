/** The exact remainder after fee and tribute — never a separate rounded
 *  computation, so it can't drift from payment - fee - tribute. */
export function sellerPayout(payment: bigint, fee: bigint, tribute: bigint): bigint {
  return payment - fee - tribute;
}
