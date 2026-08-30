import { ccc } from "@ckb-ccc/core";
import { Cursor } from "../Cursor.js";
import { LockCode } from "./LockCode.js";
import { bytesToHex } from "../bytesToHex.js";

export function readLockCodes(cursor: Cursor): LockCode[] {
  const count = cursor.bytes[cursor.pos++];
  const out: LockCode[] = [];
  for (let i = 0; i < count; i++) {
    const codeHash = bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + 32));
    cursor.pos += 32;
    const hashType = ccc.hashTypeFromBytes(cursor.bytes.slice(cursor.pos, cursor.pos + 1));
    cursor.pos += 1;
    out.push({ codeHash, hashType });
  }
  return out;
}
