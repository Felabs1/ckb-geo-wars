import { Cursor } from "../Cursor";
import { LockCode } from "./LockCode";
import { DecodedOwner } from "./DecodedOwner";
import { ownerIdToHex } from "../../format";
import { readU64LE } from "./readU64LE";

export function readOneOwner(cursor: Cursor, lockCodes: LockCode[]): DecodedOwner {
  const codeIdx = cursor.bytes[cursor.pos++];
  const argsLen = cursor.bytes[cursor.pos++];
  const args = ownerIdToHex(cursor.bytes.slice(cursor.pos, cursor.pos + argsLen));
  cursor.pos += argsLen;
  const balance = readU64LE(cursor);
  const code = lockCodes[codeIdx];
  if (!code) throw new Error("board state v2: owner lock code index out of range");
  return { lock: { codeHash: code.codeHash, hashType: code.hashType, args }, balance };
}
