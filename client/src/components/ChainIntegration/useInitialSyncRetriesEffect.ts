import { useEffect } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../../chain";
import { isReadyForInitialSync } from "./isReadyForInitialSync";

interface InitialSyncRetriesDeps {
  isSimulating: boolean;
  client: ccc.Client | undefined;
  gridReady: boolean;
  syncFromChain: (reason?: string) => Promise<void>;
}

export function useInitialSyncRetriesEffect(deps: InitialSyncRetriesDeps): void {
  useEffect(() => {
    if (!isReadyForInitialSync(deps.isSimulating, deps.client, deps.gridReady)) return;
    chainDebug.step("Bridge", "initial sync + retries scheduled"); void deps.syncFromChain("mount");
    const retry1 = window.setTimeout(() => void deps.syncFromChain("retry-4s"), 4000);
    const retry2 = window.setTimeout(() => void deps.syncFromChain("retry-10s"), 10000);
    return () => { window.clearTimeout(retry1); window.clearTimeout(retry2); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.isSimulating, deps.client, deps.gridReady, deps.syncFromChain]);
}
