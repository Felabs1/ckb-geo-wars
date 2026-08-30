import { Cursor } from "../Cursor.js";
import { LockCode } from "./LockCode.js";
import { DecodedOwner } from "./DecodedOwner.js";
import { bytesToHex } from "../bytesToHex.js";
import { readU64LE } from "./readU64LE.js";

export function readOneOwner(cursor: Cursor, lockCodes: LockCode[]): DecodedOwner {
  const codeIdx = cursor.bytes[cursor.pos++];
  const argsLen = cursor.bytes[cursor.pos++];
  const args = bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + argsLen));
  cursor.pos += argsLen;
  const balance = readU64LE(cursor);
  const code = lockCodes[codeIdx];
  if (!code) throw new Error("board state v2: owner lock code index out of range");
  return { lock: { codeHash: code.codeHash, hashType: code.hashType, args }, balance };
}
