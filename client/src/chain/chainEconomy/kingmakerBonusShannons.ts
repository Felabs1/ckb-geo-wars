import { KINGMAKER_BONUS_RATE } from "../../game/economy";

export function kingmakerBonusShannons(paymentShannons: bigint): bigint {
  return (paymentShannons * BigInt(Math.round(KINGMAKER_BONUS_RATE * 1000))) / 1000n;
}
