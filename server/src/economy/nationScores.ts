export interface ScoredTile {
  nation: string;
  price: bigint;
}

export function nationScores(tiles: ScoredTile[]): Map<string, bigint> {
  const scores = new Map<string, bigint>();
  for (const t of tiles) {
    if (t.nation === "Unclaimed") continue;
    scores.set(t.nation, (scores.get(t.nation) ?? 0n) + t.price);
  }
  return scores;
}
