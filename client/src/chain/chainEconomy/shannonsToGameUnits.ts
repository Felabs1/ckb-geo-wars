/** Game-unit float from shannons (1 CKB = 1.0 game unit in testnet mode). */
export function shannonsToGameUnits(shannons: bigint): number {
  return Number(shannons) / 100_000_000;
}
