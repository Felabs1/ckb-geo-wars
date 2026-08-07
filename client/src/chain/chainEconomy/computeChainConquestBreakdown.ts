import { conquestPaymentShannons } from "../territoryData";
import { ChainConquestBreakdown } from "./ChainConquestBreakdown";
import { computeChainConquestFees } from "./computeChainConquestFees";

export function computeChainConquestBreakdown(listedShannons: bigint): ChainConquestBreakdown {
  const paymentShannons = conquestPaymentShannons(listedShannons);
  return {
    listedShannons,
    paymentShannons,
    principalShannons: listedShannons,
    profitShannons: listedShannons / 5n,
    ...computeChainConquestFees(paymentShannons),
  };
}
