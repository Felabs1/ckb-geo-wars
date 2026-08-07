import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";

export function findLockInOutputs(tx: ccc.Transaction, target: string, typeScript: ccc.Script): ccc.Script | null {
  for (const output of tx.outputs) {
    if (output.type?.eq(typeScript)) continue;
    if (output.lock.hash().toLowerCase() === target) {
      chainDebug.step("Cells", "resolveLockScriptByHash — found in provenance outputs", { target });
      return output.lock;
    }
  }
  return null;
}
