/** Map pledged home nation name ↔ on-chain u32 nation_id (1-based; 0 = none). */
export function nationIdFromName(
  nationName: string,
  allNationNames: string[]
): number {
  const sorted = [...allNationNames].sort();
  const idx = sorted.indexOf(nationName);
  if (idx < 0) return 0;
  return idx + 1;
}

export function nationNameFromId(
  nationId: number,
  allNationNames: string[]
): string | null {
  if (nationId <= 0) return null;
  const sorted = [...allNationNames].sort();
  return sorted[nationId - 1] ?? null;
}

export function resolveOwnerNationFromSnap(
  snap: { isUnclaimed: boolean; nationId: number },
  nationNames: string[],
  options: {
    existingOwnerNation?: string;
    playerHomeNation?: string;
    isPlayerOwner?: boolean;
  } = {}
): string {
  if (snap.isUnclaimed) return "Unclaimed";

  const fromId = nationNameFromId(snap.nationId, nationNames);
  if (fromId) return fromId;

  if (options.isPlayerOwner && options.playerHomeNation) {
    return options.playerHomeNation;
  }
  if (
    options.existingOwnerNation &&
    options.existingOwnerNation !== "Unclaimed"
  ) {
    return options.existingOwnerNation;
  }

  return "Unclaimed";
}
