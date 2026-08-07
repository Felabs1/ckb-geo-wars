import { splitTributeAmongCitizens } from "../../game/tribute";
import type { Tile } from "../../game/types";

export interface TributeRecipient {
  label: string;
  lockHash: string;
  amountGame: number;
}

export function computeTributeRecipients(hotspotsAfter: string[], myNation: string, grid: Record<string, Tile>, poolPerNation: number): TributeRecipient[] {
  const recipients: TributeRecipient[] = [];
  hotspotsAfter.filter((n) => n !== myNation).forEach((nation) => {
    const { shares } = splitTributeAmongCitizens(poolPerNation, [{ id: "You", label: "You", pledgedNation: nation }], grid);
    shares.filter((s) => s.amount > 0).forEach((s) => recipients.push({ label: s.label, lockHash: `citizen:${s.citizenId}`, amountGame: s.amount }));
  });
  return recipients;
}
