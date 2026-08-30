import { ccc } from "@ckb-ccc/connector-react";
import { Cursor } from "../Cursor";
import { LockCode } from "./LockCode";
import { ownerIdToHex } from "../../format";

export function readOneLockCode(cursor: Cursor): LockCode {
  const codeHash = ownerIdToHex(cursor.bytes.slice(cursor.pos, cursor.pos + 32));
  cursor.pos += 32;
  const hashType = ccc.hashTypeFromBytes(cursor.bytes.slice(cursor.pos, cursor.pos + 1));
  cursor.pos += 1;
  return { codeHash, hashType };
}
