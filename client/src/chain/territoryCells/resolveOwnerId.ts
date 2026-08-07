export function resolveOwnerId(ownerLockHash: string, userLockHash: string | null, isUnclaimed: boolean): string {
  if (isUnclaimed) return "System";
  if (userLockHash && ownerLockHash.toLowerCase() === userLockHash.toLowerCase()) return "You";
  return ownerLockHash.slice(0, 10) + "…";
}
