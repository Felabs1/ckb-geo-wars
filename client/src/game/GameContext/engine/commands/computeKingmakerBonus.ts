import { KINGMAKER_BONUS_RATE } from "../../../economy";

export function computeKingmakerBonus(isPlayer: boolean, victimNation: string, hotspotsBefore: string[], hotspotsAfter: string[], payment: number): number {
  const dethroned = victimNation !== "Unclaimed" && hotspotsBefore.includes(victimNation) && !hotspotsAfter.includes(victimNation);
  return isPlayer && dethroned ? payment * KINGMAKER_BONUS_RATE : 0;
}
