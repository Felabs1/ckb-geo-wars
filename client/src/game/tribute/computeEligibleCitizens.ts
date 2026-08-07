import { Citizen, Tile } from "../types";
import { MIN_EMPIRE_FOR_TRIBUTE } from "../economy";
import { personalEmpireValue } from "./personalEmpireValue";

export interface EligibleCitizen {
  citizen: Citizen;
  empire: number;
}

/** Citizens with enough personal empire to receive tribute (no free-rider equal split). */
export function computeEligibleCitizens(citizens: Citizen[], grid: Record<string, Tile>): EligibleCitizen[] {
  return citizens
    .map((c) => ({ citizen: c, empire: personalEmpireValue(c.id, c.pledgedNation, grid) }))
    .filter((e) => e.empire >= MIN_EMPIRE_FOR_TRIBUTE);
}
