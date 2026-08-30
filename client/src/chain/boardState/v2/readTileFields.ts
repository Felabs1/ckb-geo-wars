import { Cursor } from "../Cursor";
import { TileFields } from "./TileFields";
import { readU16LE } from "./readU16LE";
import { readU64LE } from "./readU64LE";

export function readTileFields(cursor: Cursor): TileFields {
  const iso = new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + 2)).trim().toUpperCase();
  cursor.pos += 2;
  const ownerIdx = readU16LE(cursor);
  const nationIdx = cursor.bytes[cursor.pos++];
  const price = readU64LE(cursor);
  return { iso, ownerIdx, nationIdx, price };
}
