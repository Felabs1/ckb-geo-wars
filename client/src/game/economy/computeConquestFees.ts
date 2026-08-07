import { PROTOCOL_FEE_RATE, TRIBUTE_RATE } from "./constants";

export interface ConquestFees {
  protocolFee: number;
  tributePool: number;
  sellerPayout: number;
}

export function computeConquestFees(payment: number): ConquestFees {
  const protocolFee = payment * PROTOCOL_FEE_RATE;
  const tributePool = payment * TRIBUTE_RATE;
  const sellerPayout = payment - protocolFee - tributePool;
  return { protocolFee, tributePool, sellerPayout };
}
