import { MAX_CITIZEN_TRIBUTE_SHARE } from "../economy";
import { RawTributeShare } from "./computeRawShares";
import { TributeShare } from "../types";

/** Whale cap: no citizen takes more than MAX_CITIZEN_TRIBUTE_SHARE of the pool; excess returns to protocol. */
export function capTributeShares(nationPool: number, raw: RawTributeShare[]): { shares: TributeShare[]; unallocated: number } {
  const maxPerCitizen = nationPool * MAX_CITIZEN_TRIBUTE_SHARE;
  let cappedTotal = 0;
  const shares = raw.map((r) => {
    const amount = Math.min(r.rawShare, maxPerCitizen);
    cappedTotal += amount;
    return { citizenId: r.citizenId, label: r.label, amount, sharePct: r.sharePct, empire: r.empire };
  });
  return { shares, unallocated: nationPool - cappedTotal };
}
