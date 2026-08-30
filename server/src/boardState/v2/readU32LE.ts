import { Cursor } from "../Cursor.js";

export function readU32LE(cursor: Cursor): number {
  const v = cursor.view.getUint32(cursor.pos, true);
  cursor.pos += 4;
  return v;
}
