import { Cursor } from "../Cursor.js";
import { LockCode } from "./LockCode.js";
import { DecodedOwner } from "./DecodedOwner.js";
import { readOneOwner } from "./readOneOwner.js";
import { readU16LE } from "./readU16LE.js";

export function readOwners(cursor: Cursor, lockCodes: LockCode[]): DecodedOwner[] {
  const count = readU16LE(cursor);
  const out: DecodedOwner[] = [];
  for (let i = 0; i < count; i++) out.push(readOneOwner(cursor, lockCodes));
  return out;
}
