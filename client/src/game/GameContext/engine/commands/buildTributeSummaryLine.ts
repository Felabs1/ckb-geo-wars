import type { TributeShare } from "../../../tribute";

export function buildTributeSummaryLine(nation: string, poolPerNation: number, shares: TributeShare[], unallocated: number): string {
  const topLines = shares
    .filter((s) => s.amount > 0.00001)
    .slice(0, 3)
    .map((s) => `${s.label} $${s.amount.toFixed(4)} (${s.sharePct.toFixed(0)}%)`)
    .join(", ");
  const protocolNote = unallocated > 0 ? ` · $${unallocated.toFixed(4)} → protocol` : "";
  return `[TRIBUTE] ${nation} $${poolPerNation.toFixed(4)} → ${topLines || "none (need land)"}${protocolNote}`;
}
