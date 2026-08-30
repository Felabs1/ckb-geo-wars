/** Equal split across hotspots; the remainder from N not dividing the pool
 *  evenly goes to the protocol (see plan item 25). */
export function tributeSplit(tribute: bigint, hotspotCount: number): { perHotspot: bigint; toProtocol: bigint } {
  if (hotspotCount === 0) return { perHotspot: 0n, toProtocol: tribute };
  const perHotspot = tribute / BigInt(hotspotCount);
  return { perHotspot, toProtocol: tribute - perHotspot * BigInt(hotspotCount) };
}
