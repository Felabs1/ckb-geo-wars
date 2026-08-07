export function getHotspotRank(
  nation: string,
  topSuperpowers: string[]
): number | null {
  const idx = topSuperpowers.indexOf(nation);
  return idx >= 0 ? idx : null;
}
