export function requireBuyerLockHash(lockHash: string | null): string {
  if (!lockHash) throw new Error("Could not resolve your JoyID lock hash");
  return lockHash;
}
