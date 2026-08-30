import { Cursor } from "../Cursor";
import { LockCode } from "./LockCode";
import { DecodedOwner } from "./DecodedOwner";
import { readOneOwner } from "./readOneOwner";
import { readU16LE } from "./readU16LE";

export function readOwners(cursor: Cursor, lockCodes: LockCode[]): DecodedOwner[] {
  const count = readU16LE(cursor);
  const out: DecodedOwner[] = [];
  for (let i = 0; i < count; i++) out.push(readOneOwner(cursor, lockCodes));
  return out;
}
