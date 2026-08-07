export function matchesLock(lockHash: string, candidate?: string | null): boolean {
  return Boolean(candidate) && lockHash.toLowerCase() === candidate!.toLowerCase();
}
