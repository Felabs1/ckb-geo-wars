import type { ChainConquestBreakdown } from "../../chain";

export function computePoolPerNation(breakdown: ChainConquestBreakdown, hotspotsAfter: string[]): number {
  if (hotspotsAfter.length === 0) return 0;
  return Number(breakdown.tributePoolShannons) / 100_000_000 / hotspotsAfter.length;
}
