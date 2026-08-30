import type { LockRef } from "../../identity/index.js";
import { LockCode } from "./LockCode.js";

export function lockCodeIndexOf(lock: LockRef, lockCodes: LockCode[]): number {
  const idx = lockCodes.findIndex((c) => c.codeHash.toLowerCase() === lock.codeHash.toLowerCase() && c.hashType === lock.hashType);
  if (idx === -1) throw new Error(`board state v2: lock code not in dictionary (${lock.codeHash} ${lock.hashType})`);
  return idx;
}
