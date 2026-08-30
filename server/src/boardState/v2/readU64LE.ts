import { Cursor } from "../Cursor.js";

export function readU64LE(cursor: Cursor): bigint {
  const v = cursor.view.getBigUint64(cursor.pos, true);
  cursor.pos += 8;
  return v;
}
