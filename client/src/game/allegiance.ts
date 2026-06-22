export const BASE_SWITCH_FEE = 0.2;

/** Multiplier by Hotspot rank (#1, #2, #3). */
const HOTSPOT_MULTIPLIERS = [3, 2, 1.5] as const;
const UNRANKED_MULTIPLIER = 1;

export function getHotspotRank(
  nation: string,
  topSuperpowers: string[]
): number | null {
  const idx = topSuperpowers.indexOf(nation);
  return idx >= 0 ? idx : null;
}

export function getSwitchFee(
  nation: string,
  topSuperpowers: string[]
): number {
  const rank = getHotspotRank(nation, topSuperpowers);
  const multiplier =
    rank !== null ? HOTSPOT_MULTIPLIERS[rank] ?? UNRANKED_MULTIPLIER : UNRANKED_MULTIPLIER;
  return BASE_SWITCH_FEE * multiplier;
}

export function getHotspotLabel(rank: number | null): string | null {
  if (rank === null) return null;
  return `#${rank + 1} Hotspot`;
}
