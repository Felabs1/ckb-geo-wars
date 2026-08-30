import { Cursor } from "../Cursor.js";

export function readU16LE(cursor: Cursor): number {
  const v = cursor.view.getUint16(cursor.pos, true);
  cursor.pos += 2;
  return v;
}
