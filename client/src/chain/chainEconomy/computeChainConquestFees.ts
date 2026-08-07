export interface ChainConquestFees {
  protocolFeeShannons: bigint;
  tributePoolShannons: bigint;
  sellerPayoutShannons: bigint;
}

export function computeChainConquestFees(paymentShannons: bigint): ChainConquestFees {
  const protocolFeeShannons = paymentShannons / 100n;
  const tributePoolShannons = (paymentShannons * 2n) / 100n;
  const sellerPayoutShannons = paymentShannons - protocolFeeShannons - tributePoolShannons;
  return { protocolFeeShannons, tributePoolShannons, sellerPayoutShannons };
}
