import { TRIBUTE_RATE } from "../../../economy";

export function computeTributePool(payment: number, hotspotCount: number): { totalTribute: number; poolPerNation: number } {
  const totalTribute = payment * TRIBUTE_RATE;
  return { totalTribute, poolPerNation: totalTribute / hotspotCount };
}
