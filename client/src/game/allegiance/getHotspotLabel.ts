export function getHotspotLabel(rank: number | null): string | null {
  if (rank === null) return null;
  return `#${rank + 1} Hotspot`;
}
