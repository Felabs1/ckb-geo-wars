/** Map pledged home nation name to on-chain u32 nation_id (1-based; 0 = none). */
export function nationIdFromName(
  nationName: string,
  allNationNames: string[]
): number {
  const sorted = [...allNationNames].sort();
  const idx = sorted.indexOf(nationName);
  if (idx < 0) return 0;
  return idx + 1;
}
