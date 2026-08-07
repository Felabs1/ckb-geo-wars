import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../../chain";

export function isReadyForInitialSync(isSimulating: boolean, client: ccc.Client | undefined, gridReady: boolean): boolean {
  if (!isSimulating) return false;
  if (!client) { chainDebug.warn("Bridge", "testnet on but no CCC client yet"); return false; }
  if (!gridReady) { chainDebug.warn("Bridge", "testnet on but map grid not ready yet"); return false; }
  return true;
}
