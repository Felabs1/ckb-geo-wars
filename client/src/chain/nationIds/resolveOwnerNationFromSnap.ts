import { nationNameFromId } from "./nationNameFromId";
import { fallbackOwnerNation, ResolveOwnerNationOptions } from "./fallbackOwnerNation";

export function resolveOwnerNationFromSnap(
  snap: { isUnclaimed: boolean; nationId: number },
  nationNames: string[],
  options: ResolveOwnerNationOptions = {}
): string {
  if (snap.isUnclaimed) return "Unclaimed";
  const fromId = nationNameFromId(snap.nationId, nationNames);
  return fromId ?? fallbackOwnerNation(options);
}
