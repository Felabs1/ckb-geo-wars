import { ccc } from "@ckb-ccc/core";

/** The Type ID script that makes the state cell a singleton. Needs no cell dep —
 *  Type ID is implemented natively by the CKB VM, not deployed as a script. */
export async function getStateTypeScript(client: ccc.Client, args: string): Promise<ccc.Script> {
  return ccc.Script.fromKnownScript(client, ccc.KnownScript.TypeId, args);
}
