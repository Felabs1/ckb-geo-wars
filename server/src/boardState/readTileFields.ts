import { Cursor } from "./Cursor.js";

export interface TileFields {
  iso: string;
  ownerIdx: number;
  nationIdx: number;
  price: bigint;
}

export function readTileFields(cursor: Cursor): TileFields {
  const iso = new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + 2)).trim().toUpperCase();
  cursor.pos += 2;
  const ownerIdx = cursor.bytes[cursor.pos++];
  const nationIdx = cursor.bytes[cursor.pos++];
  const price = cursor.view.getBigUint64(cursor.pos, true);
  cursor.pos += 8;
  return { iso, ownerIdx, nationIdx, price };
}
