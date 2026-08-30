import type { LockRef } from "../types";
import { Cursor } from "../Cursor";
import { LockCode } from "./LockCode";
import { ownerIdToHex } from "../../format";

export function readProtocolLock(cursor: Cursor, lockCodes: LockCode[]): LockRef {
  const codeIdx = cursor.bytes[cursor.pos++];
  const argsLen = cursor.bytes[cursor.pos++];
  const args = ownerIdToHex(cursor.bytes.slice(cursor.pos, cursor.pos + argsLen));
  cursor.pos += argsLen;
  const code = lockCodes[codeIdx];
  if (!code) throw new Error("board state v2: protocol lock code index out of range");
  return { codeHash: code.codeHash, hashType: code.hashType, args };
}
