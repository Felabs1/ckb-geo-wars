import { chainDebug } from "../debugLog";

export function guardProvenanceTx(txHash: string | undefined, target: string): txHash is string {
  if (txHash) return true;
  chainDebug.warn("Cells", "resolveLockScriptByHash — no provenance tx", { target });
  return false;
}
