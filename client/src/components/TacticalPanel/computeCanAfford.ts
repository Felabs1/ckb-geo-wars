export function computeCanAfford(liveSessionActive: boolean, useChain: boolean, ckbBalance: bigint | null, wallet: number, conquestCost: number | bigint): boolean {
  if (liveSessionActive) return true;
  return useChain ? ckbBalance !== null && ckbBalance >= (conquestCost as bigint) : wallet >= (conquestCost as number);
}
