import { Cursor } from "./Cursor.js";

export function readNations(cursor: Cursor): string[] {
  const count = cursor.bytes[cursor.pos++];
  const nations: string[] = [];
  for (let i = 0; i < count; i++) {
    const len = cursor.bytes[cursor.pos++];
    nations.push(new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + len)));
    cursor.pos += len;
  }
  return nations;
}
