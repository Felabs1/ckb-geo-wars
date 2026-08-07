import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";

export function requireTerritoryOutputIndex(tx: ccc.Transaction, txHash: string, typeScript: ccc.Script): number {
  const idx = tx.outputs.findIndex((o) => o.type?.eq(typeScript));
  if (idx >= 0) return idx;
  chainDebug.error("Tx", "territory output missing in registration tx", undefined, { txHash, outputCount: tx.outputs.length });
  throw new Error("Territory output not found in registration tx");
}
