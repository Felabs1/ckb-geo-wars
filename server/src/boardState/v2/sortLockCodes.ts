import type { LockRef } from "../../identity/index.js";
import { LockCode } from "./LockCode.js";
import { lockCodeBytes } from "./lockCodeBytes.js";
import { compareBytes } from "./compareBytes.js";

/** Distinct (codeHash, hashType) pairs across every lock the board
 *  references, sorted ascending — this is what makes lock-code duplicates
 *  unrepresentable and keeps the dictionary a single canonical form. */
export function sortLockCodes(locks: LockRef[]): LockCode[] {
  const seen = new Map<string, LockCode>();
  for (const l of locks) {
    const key = `${l.codeHash.toLowerCase()}:${l.hashType}`;
    if (!seen.has(key)) seen.set(key, { codeHash: l.codeHash.toLowerCase(), hashType: l.hashType });
  }
  return [...seen.values()].sort((a, b) => compareBytes(lockCodeBytes(a), lockCodeBytes(b)));
}
