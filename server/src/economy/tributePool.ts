import { TRIBUTE_BPS, BPS_DENOM } from "./constants.js";

export function tributePool(payment: bigint): bigint {
  return (payment * TRIBUTE_BPS) / BPS_DENOM;
}
