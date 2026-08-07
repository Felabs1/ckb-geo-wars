import { ccc } from "@ckb-ccc/core";
import { STATE_LOCK_ARGS } from "./constants.js";

export async function getStateLock(client: ccc.Client): Promise<ccc.Script> {
  return ccc.Script.fromKnownScript(
    client,
    ccc.KnownScript.AlwaysSuccess,
    STATE_LOCK_ARGS
  );
}
