import { PLEDGE_STORAGE_KEY } from "./constants";
import type { Citizen } from "../../types";

export function writeSavedPledge(myNation: string, myNationColor: string, coCitizens: Citizen[]): void {
  sessionStorage.setItem(PLEDGE_STORAGE_KEY, JSON.stringify({ myNation, myNationColor, coCitizens }));
}
