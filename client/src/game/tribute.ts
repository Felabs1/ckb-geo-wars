import {
  MAX_CITIZEN_TRIBUTE_SHARE,
  MIN_EMPIRE_FOR_TRIBUTE,
} from "./economy";
import { Citizen, Tile, TributeShare } from "./types";

export const CO_CITIZENS_PER_NATION = 9;

export type { TributeShare };

export function personalEmpireValue(
  citizenId: string,
  pledgedNation: string,
  grid: Record<string, Tile>
): number {
  return Object.values(grid)
    .filter(
      (t) => t.ownerId === citizenId && t.ownerNation === pledgedNation
    )
    .reduce((sum, t) => sum + t.price, 0);
}

/** Proportional split with min empire gate + whale cap; unallocated returns to protocol. */
export function splitTributeAmongCitizens(
  nationPool: number,
  citizens: Citizen[],
  grid: Record<string, Tile>
): { shares: TributeShare[]; unallocated: number } {
  if (citizens.length === 0 || nationPool <= 0) {
    return { shares: [], unallocated: nationPool };
  }

  const eligible = citizens
    .map((c) => ({
      citizen: c,
      empire: personalEmpireValue(c.id, c.pledgedNation, grid),
    }))
    .filter((e) => e.empire >= MIN_EMPIRE_FOR_TRIBUTE);

  if (eligible.length === 0) {
    return { shares: [], unallocated: nationPool };
  }

  const totalEmpire = eligible.reduce((sum, e) => sum + e.empire, 0);

  let raw = eligible.map(({ citizen, empire }) => ({
    citizenId: citizen.id,
    label: citizen.label,
    empire,
    rawShare: nationPool * (empire / totalEmpire),
    sharePct: (empire / totalEmpire) * 100,
  }));

  const maxPerCitizen = nationPool * MAX_CITIZEN_TRIBUTE_SHARE;
  let cappedTotal = 0;
  raw = raw.map((r) => {
    const amount = Math.min(r.rawShare, maxPerCitizen);
    cappedTotal += amount;
    return { ...r, amount };
  });

  const unallocated = nationPool - cappedTotal;

  return {
    shares: raw.map((r) => ({
      citizenId: r.citizenId,
      label: r.label,
      amount: r.amount,
      sharePct: r.sharePct,
      empire: r.empire,
    })),
    unallocated,
  };
}

export function createCoCitizens(nationName: string): Citizen[] {
  return Array.from({ length: CO_CITIZENS_PER_NATION }, (_, i) => ({
    id: `sim_${nationName}_${i}`,
    label: `Citizen ${String.fromCharCode(65 + i)}`,
    pledgedNation: nationName,
  }));
}
