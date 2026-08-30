/** Map a tile id to the 2-letter ISO code used in settled board state. */
export function normalizeMapIso(countryId: string): string {
  return countryId.trim().toUpperCase().slice(0, 2);
}
