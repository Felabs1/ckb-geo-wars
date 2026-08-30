import { ccc } from "@ckb-ccc/core";
import { LEGACY_STATE_LOCK_ARGS } from "./constants.js";

/** The pre-migration AlwaysSuccess lock. Only used to FIND an old board so the
 *  next settlement can carry it into the properly locked cell. */
export async function getLegacyStateLock(client: ccc.Client): Promise<ccc.Script> {
  return ccc.Script.fromKnownScript(client, ccc.KnownScript.AlwaysSuccess, LEGACY_STATE_LOCK_ARGS);
}
