import { ccc } from "@ckb-ccc/connector-react";
import { normalizeHash } from "./normalizeHash";
import { readLockCache } from "./readLockCache";

export function scriptFromCache(lockHash: string): ccc.Script | null {
  const cached = readLockCache()[normalizeHash(lockHash)];
  if (!cached) return null;
  try {
    return ccc.Script.from(JSON.parse(cached));
  } catch {
    return null;
  }
}
