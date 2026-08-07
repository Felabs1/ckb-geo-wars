export function computeNationScores(
  grid: Record<string, { price: number; ownerNation: string }>
): Record<string, number> {
  const scores: Record<string, number> = {};
  Object.values(grid).forEach((tile) => {
    if (tile.ownerNation === "Unclaimed") return;
    scores[tile.ownerNation] = (scores[tile.ownerNation] || 0) + tile.price;
  });
  return scores;
}
