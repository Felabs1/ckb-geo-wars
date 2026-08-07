import { ccc } from "@ckb-ccc/connector-react";
import { buildGeoWarsTypeScript } from "../geoWarsScript";
import { chainDebug } from "../debugLog";
import { ParsedTxOutputs } from "./ParsedTxOutputs";
import { mapTxOutput } from "./mapTxOutput";

export async function fetchParsedTxOutputs(client: ccc.Client, txHash: string): Promise<ParsedTxOutputs | null> {
  chainDebug.step("Tx", "fetchParsedTxOutputs", { txHash });
  const res = await client.getTransaction(txHash);
  if (!res?.transaction) {
    chainDebug.warn("Tx", "transaction not found", { txHash });
    return null;
  }
  const typeScript = buildGeoWarsTypeScript(0, 0);
  return { outputs: res.transaction.outputs.map((o) => mapTxOutput(o, typeScript)) };
}
