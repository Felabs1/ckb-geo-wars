export function shortenLockHash(lockHash: string): string {
  const h = lockHash.startsWith("0x") ? lockHash : `0x${lockHash}`;
  if (h.length <= 18) return h;
  return `${h.slice(0, 10)}…${h.slice(-6)}`;
}
