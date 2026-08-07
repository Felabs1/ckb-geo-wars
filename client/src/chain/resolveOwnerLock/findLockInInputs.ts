import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { lockFromInputCell } from "./lockFromInputCell";

export async function findLockInInputs(client: ccc.Client, tx: ccc.Transaction, target: string): Promise<ccc.Script | null> {
  for (const input of tx.inputs) {
    const lock = await lockFromInputCell(client, input.previousOutput);
    if (lock && lock.hash().toLowerCase() === target) {
      chainDebug.step("Cells", "resolveLockScriptByHash — found in provenance inputs", { target });
      return lock;
    }
  }
  return null;
}
