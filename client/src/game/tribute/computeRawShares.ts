import { EligibleCitizen } from "./computeEligibleCitizens";

export interface RawTributeShare {
  citizenId: string;
  label: string;
  empire: number;
  rawShare: number;
  sharePct: number;
}

export function computeRawShares(nationPool: number, eligible: EligibleCitizen[]): RawTributeShare[] {
  const totalEmpire = eligible.reduce((sum, e) => sum + e.empire, 0);
  return eligible.map(({ citizen, empire }) => ({
    citizenId: citizen.id,
    label: citizen.label,
    empire,
    rawShare: nationPool * (empire / totalEmpire),
    sharePct: (empire / totalEmpire) * 100,
  }));
}
