import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { requireTransaction } from "./requireTransaction";
import { requireTerritoryOutputIndex } from "./requireTerritoryOutputIndex";

export async function findTerritoryOutputIndex(client: ccc.Client, txHash: string, typeScript: ccc.Script): Promise<number> {
  chainDebug.step("Tx", "findTerritoryOutputIndex", { txHash });
  const tx = requireTransaction(await client.getTransaction(txHash), txHash);
  const idx = requireTerritoryOutputIndex(tx, txHash, typeScript);
  chainDebug.step("Tx", "findTerritoryOutputIndex found", { txHash, index: idx });
  return idx;
}
