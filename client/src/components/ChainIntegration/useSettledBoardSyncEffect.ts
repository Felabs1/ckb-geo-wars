import { useEffect } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import type { SettledTile } from "../../chain/boardState";
import { syncSettledBoardOnce } from "./syncSettledBoardOnce";

type ApplySettledBoardFn = (tiles: SettledTile[], myLockHash: string | null) => void;

interface SettledBoardSyncDeps {
  client: ccc.Client | undefined;
  gridReady: boolean;
  liveSessionActive: boolean;
  settlementTx: string | null;
  applySettledBoard: ApplySettledBoardFn;
}

/**
 * Sync the settled board from CKB. This is the cross-device guarantee: after a
 * Fiber session settles, opening the game anywhere reads the same board from
 * chain. Runs on load and again whenever a settlement lands, but never during
 * a live session (the game server is authoritative while playing).
 */
export function useSettledBoardSyncEffect(deps: SettledBoardSyncDeps): void {
  useEffect(() => {
    if (!deps.client || !deps.gridReady || deps.liveSessionActive) return;
    let cancelled = false;
    void syncSettledBoardOnce(deps.client, deps.applySettledBoard, () => cancelled);
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.client, deps.gridReady, deps.liveSessionActive, deps.settlementTx, deps.applySettledBoard]);
}
