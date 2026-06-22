import {
  KINGMAKER_BONUS_RATE,
  PROTOCOL_FEE_RATE,
  TRIBUTE_RATE,
} from "../game/economy";
import { conquestPaymentShannons } from "./territoryData";

export interface ChainConquestBreakdown {
  listedShannons: bigint;
  paymentShannons: bigint;
  principalShannons: bigint;
  profitShannons: bigint;
  protocolFeeShannons: bigint;
  tributePoolShannons: bigint;
  sellerPayoutShannons: bigint;
}

/** Game-unit float from shannons (1 CKB = 1.0 game unit in testnet mode). */
export function shannonsToGameUnits(shannons: bigint): number {
  return Number(shannons) / 100_000_000;
}

export function gameUnitsToShannons(units: number): bigint {
  return BigInt(Math.round(units * 100_000_000));
}

/** Listed price before conquest from the new listed price stored after conquest. */
export function listedBeforeConquest(newListedShannons: bigint): bigint {
  return (newListedShannons * 5n) / 6n;
}

export function computeChainConquestBreakdown(
  listedShannons: bigint
): ChainConquestBreakdown {
  const paymentShannons = conquestPaymentShannons(listedShannons);
  const principalShannons = listedShannons;
  const profitShannons = listedShannons / 5n;
  const protocolFeeShannons = paymentShannons / 100n;
  const tributePoolShannons = (paymentShannons * 2n) / 100n;
  const sellerPayoutShannons =
    paymentShannons - protocolFeeShannons - tributePoolShannons;

  return {
    listedShannons,
    paymentShannons,
    principalShannons,
    profitShannons,
    protocolFeeShannons,
    tributePoolShannons,
    sellerPayoutShannons,
  };
}

export function kingmakerBonusShannons(paymentShannons: bigint): bigint {
  return (paymentShannons * BigInt(Math.round(KINGMAKER_BONUS_RATE * 1000))) / 1000n;
}

export { TRIBUTE_RATE, PROTOCOL_FEE_RATE, KINGMAKER_BONUS_RATE };
