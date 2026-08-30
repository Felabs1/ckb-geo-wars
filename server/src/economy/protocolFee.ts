import { PROTOCOL_FEE_BPS, BPS_DENOM } from "./constants.js";

export function protocolFee(payment: bigint): bigint {
  return (payment * PROTOCOL_FEE_BPS) / BPS_DENOM;
}
