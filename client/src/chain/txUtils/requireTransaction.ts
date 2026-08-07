import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";

export function requireTransaction(res: { transaction?: ccc.Transaction } | undefined, txHash: string): ccc.Transaction {
  if (res?.transaction) return res.transaction;
  chainDebug.error("Tx", "registration tx not found on chain", undefined, { txHash });
  throw new Error("Could not load registration tx from chain");
}
