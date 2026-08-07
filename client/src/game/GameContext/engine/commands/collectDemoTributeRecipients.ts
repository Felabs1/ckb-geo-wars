import type { Tile, Citizen } from "../../../types";
import { TRIBUTE_RATE } from "../../../economy";
import { DemoTributeRecipient } from "./DemoTributeRecipient";
import { pushDemoTributeRecipientsForNation } from "./pushDemoTributeRecipientsForNation";

type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];

export function collectDemoTributeRecipients(payment: number, buyerId: string, buyerNation: string, hotspotsAfter: string[], gridAfter: Record<string, Tile>, getCitizensOfNation: GetCitizensFn): DemoTributeRecipient[] {
  if (hotspotsAfter.length === 0) return [];
  const poolPerNation = (payment * TRIBUTE_RATE) / hotspotsAfter.length;
  const recipients: DemoTributeRecipient[] = [];
  hotspotsAfter.forEach((nation) => pushDemoTributeRecipientsForNation(recipients, nation, buyerId, buyerNation, poolPerNation, gridAfter, getCitizensOfNation));
  return recipients;
}
