import type { LockRef } from "../../identity/index.js";
import { LockCode } from "./LockCode.js";
import { compareBytes } from "./compareBytes.js";
import { hexToBytes } from "../hexToBytes.js";
import { lockCodeIndexOf } from "./lockCodeIndexOf.js";

/** The owner entry's sort key: code_idx u8 | args_len u8 | args — matches the
 *  on-wire field order exactly, so "sorted" means the same thing on both
 *  sides of the encode/decode boundary. */
function ownerSortBytes(owner: LockRef, lockCodes: LockCode[]): Uint8Array {
  const args = hexToBytes(owner.args);
  return new Uint8Array([lockCodeIndexOf(owner, lockCodes), args.length, ...args]);
}

/** Distinct owner locks across every tile, sorted ascending — this is what
 *  makes a duplicate or out-of-range owner index unrepresentable. */
export function sortOwners(owners: LockRef[], lockCodes: LockCode[]): LockRef[] {
  const seen = new Map<string, LockRef>();
  for (const o of owners) {
    const key = `${o.codeHash.toLowerCase()}:${o.hashType}:${o.args.toLowerCase()}`;
    if (!seen.has(key)) seen.set(key, { codeHash: o.codeHash.toLowerCase(), hashType: o.hashType, args: o.args.toLowerCase() });
  }
  return [...seen.values()].sort((a, b) => compareBytes(ownerSortBytes(a, lockCodes), ownerSortBytes(b, lockCodes)));
}
