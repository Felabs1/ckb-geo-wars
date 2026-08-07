import { waitForIndexer } from "../../chain";

type SyncFromChainFn = (reason?: string) => Promise<void>;

/**
 * Reconcile with chain truth in the background so the UI (which already
 * shows the change optimistically) doesn't block on a fixed indexer sleep.
 */
export function scheduleBackgroundResync(syncFromChain: SyncFromChainFn, reason: string): void {
  void (async () => {
    await waitForIndexer(3000);
    await syncFromChain(reason);
  })();
}
