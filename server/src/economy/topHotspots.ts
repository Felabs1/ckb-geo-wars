/**
 * The client's demo version (`Object.keys(scores).sort((a,b) => scores[b] -
 * scores[a])`) has no tie-break, so equal scores resolve by object-key
 * insertion order — not reproducible across a replay. Ties break by nation
 * name ascending here, so the same board always produces the same hotspots.
 */
export function topHotspots(scores: Map<string, bigint>, count: number): string[] {
  return [...scores.entries()]
    .filter(([, score]) => score > 0n)
    .sort(([nameA, a], [nameB, b]) => {
      if (a !== b) return a > b ? -1 : 1;
      return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
    })
    .slice(0, count)
    .map(([name]) => name);
}
