import { BASE_SWITCH_FEE } from "./constants";
import { getHotspotRank } from "./getHotspotRank";

/** Multiplier by Hotspot rank (#1, #2, #3). */
const HOTSPOT_MULTIPLIERS = [3, 2, 1.5] as const;
const UNRANKED_MULTIPLIER = 1;

export function getSwitchFee(nation: string, topSuperpowers: string[]): number {
  const rank = getHotspotRank(nation, topSuperpowers);
  const multiplier =
    rank !== null ? HOTSPOT_MULTIPLIERS[rank] ?? UNRANKED_MULTIPLIER : UNRANKED_MULTIPLIER;
  return BASE_SWITCH_FEE * multiplier;
}
