import { Cursor } from "./Cursor";
import { SettledTile } from "./types";
import { readOneTile } from "./readOneTile";

export function readTiles(cursor: Cursor, nations: string[], owners: string[]): SettledTile[] {
  const count = cursor.view.getUint16(cursor.pos, true);
  cursor.pos += 2;
  const tiles: SettledTile[] = [];
  for (let i = 0; i < count; i++) tiles.push(readOneTile(cursor, nations, owners));
  return tiles;
}
