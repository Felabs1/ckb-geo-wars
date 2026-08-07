import { useCallback } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../../chain";
import type { ChainTerritorySnapshot } from "../../chain";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";
import { checkCanStartSync } from "./checkCanStartSync";
import { logUserLockHashStatus } from "./logUserLockHashStatus";
import { fetchAndApplySnapshots } from "./fetchAndApplySnapshots";

type ApplyChainSnapshotsFn = (snapshots: ChainTerritorySnapshot[], userLockHash: string | null) => void;
type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;

interface SyncFromChainDeps {
  client: ccc.Client | undefined;
  signer: ccc.Signer | undefined;
  refs: ChainIntegrationRefs;
  applyChainSnapshots: ApplyChainSnapshotsFn;
  showChainToast: ShowChainToastFn;
  gridReady: boolean;
  isSimulating: boolean;
  refreshUserIdentity: () => Promise<void>;
}

/**
 * Bounded exception (see refactor plan): the `syncingRef` mutex + try/catch/
 * finally must stay together — `finally` resetting the mutex has to run no
 * matter how the try block exits, or a failed sync would permanently wedge
 * every future sync attempt. Every step inside the try is its own ≤10-line
 * file; only the guard-and-mutex sequencing lives here.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useSyncFromChain(deps: SyncFromChainDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback(async (reason = "manual") => {
    if (!checkCanStartSync(deps.client, deps.refs, reason)) return;
    deps.refs.syncingRef.current = true;
    chainDebug.step("Sync", `start (${reason})`, { hasSigner: Boolean(deps.signer), gridReady: deps.gridReady, isSimulating: deps.isSimulating });
    try {
      await deps.refreshUserIdentity();
      logUserLockHashStatus(deps.refs);
      await fetchAndApplySnapshots(deps.client, deps.applyChainSnapshots, deps.refs, reason);
    } catch (err) {
      chainDebug.error("Sync", `failed (${reason})`, err);
      const message = err instanceof Error ? err.message : "Chain sync failed — check console";
      deps.showChainToast(message, "error");
    } finally {
      deps.refs.syncingRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.client, deps.signer, deps.applyChainSnapshots, deps.showChainToast, deps.gridReady, deps.isSimulating, deps.refreshUserIdentity]);
}
