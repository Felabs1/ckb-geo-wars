import { ccc } from "@ckb-ccc/core";
import type { LockRef } from "../../identity/index.js";

/** A LockRef's hash, for use as a Map key — LockRef objects aren't
 *  reference-equal across decodes, so grouping/lookup by value needs this. */
export function lockHashKey(lock: LockRef): string {
  return ccc.Script.from(lock).hash();
}
