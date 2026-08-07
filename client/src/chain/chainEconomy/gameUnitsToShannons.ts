export function gameUnitsToShannons(units: number): bigint {
  return BigInt(Math.round(units * 100_000_000));
}
