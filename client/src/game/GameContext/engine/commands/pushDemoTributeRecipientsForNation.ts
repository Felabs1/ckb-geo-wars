import type { Tile, Citizen } from "../../../types";
import { splitTributeAmongCitizens } from "../../../tribute";
import { DemoTributeRecipient } from "./DemoTributeRecipient";

type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];

export function pushDemoTributeRecipientsForNation(recipients: DemoTributeRecipient[], nation: string, buyerId: string, buyerNation: string, poolPerNation: number, gridAfter: Record<string, Tile>, getCitizensOfNation: GetCitizensFn): void {
  if (nation === buyerNation) return;
  const citizens = getCitizensOfNation(nation, buyerId === "You", buyerNation);
  const { shares } = splitTributeAmongCitizens(poolPerNation, citizens, gridAfter);
  shares.forEach((s) => { if (s.amount > 0) recipients.push({ label: s.label, id: s.citizenId, amount: s.amount }); });
}
