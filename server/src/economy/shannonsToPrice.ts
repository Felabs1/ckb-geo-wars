/** Shannons -> game-unit CKB price (float), for live display only — never
 *  feed this back into a money computation, only into the WS/UI display field. */
export function shannonsToPrice(shannons: bigint): number {
  return Number(shannons) / 100_000_000;
}
