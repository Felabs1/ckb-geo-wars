export function nationNameFromId(
  nationId: number,
  allNationNames: string[]
): string | null {
  if (nationId <= 0) return null;
  const sorted = [...allNationNames].sort();
  return sorted[nationId - 1] ?? null;
}
