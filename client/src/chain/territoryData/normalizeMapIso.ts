/** Map tile id to 2-letter ISO stored in territory cell data. */
export function normalizeMapIso(countryId: string): string {
  return countryId.trim().toUpperCase().slice(0, 2);
}
