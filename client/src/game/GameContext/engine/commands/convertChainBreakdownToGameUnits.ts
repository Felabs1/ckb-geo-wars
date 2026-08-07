import type { ChainConquestBreakdown } from "../../../../chain/chainEconomy";
import { shannonsToGameUnits } from "../../../../chain/chainEconomy";

export interface GameUnitBreakdown {
  payment: number;
  listed: number;
  principal: number;
  profit: number;
  protocolFee: number;
  tributePool: number;
  sellerPayout: number;
}

export function convertChainBreakdownToGameUnits(breakdown: ChainConquestBreakdown): GameUnitBreakdown {
  return {
    payment: shannonsToGameUnits(breakdown.paymentShannons), listed: shannonsToGameUnits(breakdown.listedShannons),
    principal: shannonsToGameUnits(breakdown.principalShannons), profit: shannonsToGameUnits(breakdown.profitShannons),
    protocolFee: shannonsToGameUnits(breakdown.protocolFeeShannons), tributePool: shannonsToGameUnits(breakdown.tributePoolShannons),
    sellerPayout: shannonsToGameUnits(breakdown.sellerPayoutShannons),
  };
}
