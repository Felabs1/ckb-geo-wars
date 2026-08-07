import { Cursor } from "./Cursor.js";
import { bytesToHex } from "./bytesToHex.js";

export function readOwners(cursor: Cursor): string[] {
  const count = cursor.bytes[cursor.pos++];
  const owners: string[] = [];
  for (let i = 0; i < count; i++) {
    owners.push(bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + 32)));
    cursor.pos += 32;
  }
  return owners;
}
