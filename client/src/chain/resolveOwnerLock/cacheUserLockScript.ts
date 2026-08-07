import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { normalizeHash } from "./normalizeHash";
import { readLockCache } from "./readLockCache";
import { writeLockCache } from "./writeLockCache";
import { serializeScript } from "./serializeScript";

/** Cache the user's lock script so we can pay them after conquest away. */
export function cacheUserLockScript(lockHash: string, script: ccc.Script): void {
  const hash = normalizeHash(lockHash);
  const cache = readLockCache();
  cache[hash] = serializeScript(script);
  writeLockCache(cache);
  chainDebug.step("Cells", "cacheUserLockScript", { lockHash: hash });
}
