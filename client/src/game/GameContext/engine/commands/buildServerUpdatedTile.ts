import type { Tile, Nation } from "../../../types";
import type { ServerTile } from "../../../../net/gameSocket";
import { stringToColor } from "../../../utils";

export function buildServerUpdatedTile(tile: Tile, st: ServerTile, myServerId: string | null, nations: Record<string, Nation>): Tile {
  const isMine = myServerId != null && st.ownerId === myServerId;
  const color = nations[st.ownerNation]?.color ?? stringToColor(st.ownerNation);
  return { ...tile, ownerId: isMine ? "You" : `${st.ownerId.slice(0, 8)}…`, ownerNation: st.ownerNation, color, price: st.price };
}
