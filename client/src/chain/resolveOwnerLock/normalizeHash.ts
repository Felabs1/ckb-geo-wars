export function normalizeHash(hash: string): string {
  const h = hash.startsWith("0x") ? hash : `0x${hash}`;
  return h.toLowerCase();
}
