import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { buildGeoWarsTypeScript } from "../geoWarsScript";
import { findLockInInputs } from "./findLockInInputs";
import { findLockInOutputs } from "./findLockInOutputs";

export async function findLockInProvenanceTx(client: ccc.Client, txHash: string, target: string): Promise<ccc.Script | null> {
  const res = await client.getTransaction(txHash);
  if (!res?.transaction) return null;
  const found = (await findLockInInputs(client, res.transaction, target)) ?? findLockInOutputs(res.transaction, target, buildGeoWarsTypeScript(0, 0));
  if (!found) chainDebug.warn("Cells", "resolveLockScriptByHash — not found", { target });
  return found;
}
