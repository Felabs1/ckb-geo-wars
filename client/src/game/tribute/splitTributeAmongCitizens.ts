import { Citizen, Tile, TributeShare } from "../types";
import { computeEligibleCitizens } from "./computeEligibleCitizens";
import { computeRawShares } from "./computeRawShares";
import { capTributeShares } from "./capTributeShares";

/** Proportional split with min empire gate + whale cap; unallocated returns to protocol. */
export function splitTributeAmongCitizens(
  nationPool: number,
  citizens: Citizen[],
  grid: Record<string, Tile>
): { shares: TributeShare[]; unallocated: number } {
  if (citizens.length === 0 || nationPool <= 0) return { shares: [], unallocated: nationPool };
  const eligible = computeEligibleCitizens(citizens, grid);
  if (eligible.length === 0) return { shares: [], unallocated: nationPool };
  return capTributeShares(nationPool, computeRawShares(nationPool, eligible));
}
