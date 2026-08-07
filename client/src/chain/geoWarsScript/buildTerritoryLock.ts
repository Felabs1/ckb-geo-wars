import { ccc } from "@ckb-ccc/connector-react";

/**
 * Territory cells use AlwaysSuccess lock — ownership lives in cell data.
 * Anyone can submit a conquest tx; the type script enforces the rules.
 */
export async function buildTerritoryLock(
  client: ccc.Client
): Promise<ccc.Script> {
  return ccc.Script.fromKnownScript(client, ccc.KnownScript.AlwaysSuccess, "0x");
}
