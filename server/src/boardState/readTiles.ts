import { Cursor } from "./Cursor.js";
import { StateTile } from "./types.js";
import { readOneTile } from "./readOneTile.js";

export function readTiles(cursor: Cursor, nations: string[], owners: string[]): StateTile[] {
  const count = cursor.view.getUint16(cursor.pos, true);
  cursor.pos += 2;
  const tiles: StateTile[] = [];
  for (let i = 0; i < count; i++) tiles.push(readOneTile(cursor, nations, owners));
  return tiles;
}
