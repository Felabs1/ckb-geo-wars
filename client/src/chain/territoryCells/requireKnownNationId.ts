import { nationIdFromName } from "../nationIds";
import { chainDebug } from "../debugLog";

export function requireKnownNationId(homeNation: string, nationNames: string[]): number {
  const nationId = nationIdFromName(homeNation, nationNames);
  if (nationId !== 0) return nationId;
  chainDebug.error("Conquer", "unknown home nation", undefined, { homeNation, nationNames: nationNames.slice(0, 10) });
  throw new Error(`Unknown home nation: ${homeNation}`);
}
