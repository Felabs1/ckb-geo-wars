import { chainDebug } from "../debugLog";

export function requireNotAlreadyOwner(currentOwnerHex: string, userLockHash: string, isUnclaimed: boolean): void {
  if (isUnclaimed) return;
  if (currentOwnerHex.toLowerCase() !== userLockHash.toLowerCase()) return;
  chainDebug.warn("Conquer", "already own this territory");
  throw new Error("You already own this territory on chain");
}
