import type { Tile, Citizen } from "../../../types";
import { splitTributeAmongCitizens } from "../../../tribute";
import { ChainTributeRecipient } from "./ChainTributeRecipient";

type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];

export function pushChainTributeRecipientForNation(recipients: ChainTributeRecipient[], nation: string, myNation: string, poolPerNation: number, gridAfter: Record<string, Tile>, getCitizensOfNation: GetCitizensFn): void {
  if (nation === myNation) return;
  const citizens = getCitizensOfNation(nation, true, myNation);
  const { shares } = splitTributeAmongCitizens(poolPerNation, citizens, gridAfter);
  shares.forEach((s) => { if (s.amount > 0) recipients.push({ label: s.label, lockHash: `citizen:${s.citizenId}`, amountGame: s.amount }); });
}
