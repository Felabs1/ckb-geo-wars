import { Cursor } from "../Cursor";
import { LockCode } from "./LockCode";
import { readOneLockCode } from "./readOneLockCode";

export function readLockCodes(cursor: Cursor): LockCode[] {
  const count = cursor.bytes[cursor.pos++];
  const out: LockCode[] = [];
  for (let i = 0; i < count; i++) out.push(readOneLockCode(cursor));
  return out;
}
