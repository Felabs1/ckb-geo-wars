import { kingmakerBonusShannons, shannonsToGameUnits } from "../../../../chain/chainEconomy";

export function computeChainKingmakerBonus(wasUnclaimed: boolean, victimNation: string, hotspotsBefore: string[], hotspotsAfter: string[], paymentShannons: bigint): number {
  const dethroned = !wasUnclaimed && victimNation !== "Unclaimed" && hotspotsBefore.includes(victimNation) && !hotspotsAfter.includes(victimNation);
  return dethroned ? shannonsToGameUnits(kingmakerBonusShannons(paymentShannons)) : 0;
}
