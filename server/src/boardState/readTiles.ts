import { Cursor } from "./Cursor.js";
import { V1Tile } from "./v2/V1BoardState.js";
import { readOneTile } from "./readOneTile.js";

export function readTiles(cursor: Cursor, nations: string[], owners: string[]): V1Tile[] {
  const count = cursor.view.getUint16(cursor.pos, true);
  cursor.pos += 2;
  const tiles: V1Tile[] = [];
  for (let i = 0; i < count; i++) tiles.push(readOneTile(cursor, nations, owners));
  return tiles;
}
