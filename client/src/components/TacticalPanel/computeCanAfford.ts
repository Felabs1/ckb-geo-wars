export function computeCanAfford(liveSessionActive: boolean, wallet: number, conquestCost: number): boolean {
  if (liveSessionActive) return true;
  return wallet >= conquestCost;
}
