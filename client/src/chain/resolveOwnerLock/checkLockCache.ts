import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { isSameLock } from "../walletLabels";
import { scriptFromCache } from "./scriptFromCache";

export function checkLockCache(target: string): ccc.Script | null {
  const cached = scriptFromCache(target);
  if (!cached || !isSameLock(cached.hash(), target)) return null;
  chainDebug.step("Cells", "resolveLockScriptByHash — cache hit", { target });
  return cached;
}
