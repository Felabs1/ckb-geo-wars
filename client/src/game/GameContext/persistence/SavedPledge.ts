import type { Citizen } from "../../types";

export interface SavedPledge {
  myNation: string;
  myNationColor: string;
  coCitizens: Citizen[];
}
