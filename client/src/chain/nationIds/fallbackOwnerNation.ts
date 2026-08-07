export interface ResolveOwnerNationOptions {
  existingOwnerNation?: string;
  playerHomeNation?: string;
  isPlayerOwner?: boolean;
}

export function fallbackOwnerNation(options: ResolveOwnerNationOptions): string {
  if (options.isPlayerOwner && options.playerHomeNation) {
    return options.playerHomeNation;
  }
  if (options.existingOwnerNation && options.existingOwnerNation !== "Unclaimed") {
    return options.existingOwnerNation;
  }
  return "Unclaimed";
}
