import type { Tile, Citizen } from "../../../types";
import { ChainTributeRecipient } from "./ChainTributeRecipient";
import { pushChainTributeRecipientForNation } from "./pushChainTributeRecipientForNation";

type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];

export function collectChainTributeRecipients(tributePool: number, myNation: string, hotspotsAfter: string[], gridAfter: Record<string, Tile>, getCitizensOfNation: GetCitizensFn): ChainTributeRecipient[] {
  if (hotspotsAfter.length === 0) return [];
  const poolPerNation = tributePool / hotspotsAfter.length;
  const recipients: ChainTributeRecipient[] = [];
  hotspotsAfter.forEach((nation) => pushChainTributeRecipientForNation(recipients, nation, myNation, poolPerNation, gridAfter, getCitizensOfNation));
  return recipients;
}
