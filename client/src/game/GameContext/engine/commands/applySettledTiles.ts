import type { Tile, Nation } from "../../../types";
import type { SettledTile } from "../../../../chain/boardState";
import { normalizeMapIso } from "../../../../chain";
import { buildSettledTile } from "./buildSettledTile";

export function applySettledTiles(tiles: SettledTile[], nextGrid: Record<string, Tile>, myLockHash: string | null, nations: Record<string, Nation>): number {
  let changed = 0;
  for (const st of tiles) {
    const tileId = Object.keys(nextGrid).find((id) => normalizeMapIso(id) === normalizeMapIso(st.iso));
    if (!tileId) continue;
    nextGrid[tileId] = buildSettledTile(nextGrid[tileId], st, myLockHash, nations);
    changed += 1;
  }
  return changed;
}
