import { computeNationScores } from "./computeNationScores";

export function computeTopSuperpowers(grid: Record<string, { price: number; ownerNation: string }>, nationNames: string[]): string[] {
  const scores = computeNationScores(grid);
  nationNames.forEach((n) => { if (scores[n] === undefined) scores[n] = 0; });
  return Object.keys(scores).sort((a, b) => scores[b] - scores[a]).filter((n) => scores[n] > 0).slice(0, 3);
}
