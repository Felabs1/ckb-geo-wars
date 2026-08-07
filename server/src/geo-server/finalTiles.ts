import { FinalTile } from "../settlement/index.js";
import { boardSnapshot } from "./boardSnapshot.js";

/** The final live board as settlement inputs (winner address + nation per tile). */
export function finalTiles(): FinalTile[] {
  return boardSnapshot().map((t) => ({
    iso: t.iso,
    ownerAddress: t.ownerId,
    ownerNation: t.ownerNation,
    price: t.price,
  }));
}
