import { ccc } from "@ckb-ccc/core";
import { LockCode } from "./LockCode.js";
import { hexToBytes } from "../hexToBytes.js";

/** The 33-byte on-wire form of one dictionary entry: code_hash[32] | hash_type
 *  u8. Uses ccc's own hashType<->byte mapping rather than a hand-rolled one,
 *  so this always agrees with the real molecule encoding. */
export function lockCodeBytes(c: LockCode): Uint8Array {
  return new Uint8Array([...hexToBytes(c.codeHash), ...ccc.hashTypeToBytes(c.hashType)]);
}
