import type { LockRef } from "../../identity/index.js";
import { Cursor } from "../Cursor.js";
import { LockCode } from "./LockCode.js";
import { bytesToHex } from "../bytesToHex.js";

export function readProtocolLock(cursor: Cursor, lockCodes: LockCode[]): LockRef {
  const codeIdx = cursor.bytes[cursor.pos++];
  const argsLen = cursor.bytes[cursor.pos++];
  const args = bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + argsLen));
  cursor.pos += argsLen;
  const code = lockCodes[codeIdx];
  if (!code) throw new Error("board state v2: protocol lock code index out of range");
  return { codeHash: code.codeHash, hashType: code.hashType, args };
}
