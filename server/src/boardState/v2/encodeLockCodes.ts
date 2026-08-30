import { LockCode } from "./LockCode.js";
import { lockCodeBytes } from "./lockCodeBytes.js";

export function encodeLockCodes(lockCodes: LockCode[]): number[] {
  const out: number[] = [lockCodes.length];
  for (const c of lockCodes) out.push(...lockCodeBytes(c));
  return out;
}
