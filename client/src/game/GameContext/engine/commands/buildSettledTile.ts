import type { Tile, Nation } from "../../../types";
import type { SettledTile } from "../../../../chain/boardState";
import { stringToColor } from "../../../utils";

export function buildSettledTile(tile: Tile, st: SettledTile, myLockHash: string | null, nations: Record<string, Nation>): Tile {
  const isMine = Boolean(myLockHash) && st.ownerLockHash?.toLowerCase() === myLockHash!.toLowerCase();
  return {
    ...tile,
    ownerId: st.ownerLockHash ? (isMine ? "You" : `${st.ownerLockHash.slice(0, 10)}…`) : "System",
    ownerNation: st.nation,
    color: nations[st.nation]?.color ?? (st.nation === "Unclaimed" ? tile.color : stringToColor(st.nation)),
    price: Number(st.price) / 100_000_000,
  };
}
