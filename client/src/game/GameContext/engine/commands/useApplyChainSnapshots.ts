import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import type { FundFlowRecord } from "../../../fundFlowTypes";
import type { ChainTerritorySnapshot } from "../../../../chain";
import { checkLiveSessionGuard } from "./checkLiveSessionGuard";
import { logApplyChainSnapshotsStart } from "./logApplyChainSnapshotsStart";
import { checkSnapshotsNonEmpty } from "./checkSnapshotsNonEmpty";
import { checkNationsLoaded } from "./checkNationsLoaded";
import { applyAllSnapshots } from "./applyAllSnapshots";
import { commitOrWarnChainSnapshots } from "./commitOrWarnChainSnapshots";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type RecordFundFlowFn = (record: FundFlowRecord) => void;

interface ApplyChainSnapshotsDeps {
  liveSessionActiveRef: MutableRefObject<boolean>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  settledIsosRef: MutableRefObject<Set<string>>;
  myNationRef: MutableRefObject<string>;
  myNationColorRef: MutableRefObject<string>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  applySuperpowers: ApplySuperpowersFn;
  syncAllTileVisuals: () => void;
  logTx: LogTxFn;
  showToast: ShowToastFn;
  recordFundFlow: RecordFundFlowFn;
}

/**
 * Bounded exception (see refactor plan): the largest function in the original
 * file (161 lines). Every step is its own file; this orchestrator sequences
 * guards → per-tile application → commit in the original order. The
 * settledIsosRef read/write contract with applySettledBoard, and reading
 * gridBefore (not stale state) for prevTile, must not be reordered.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useApplyChainSnapshots(deps: ApplyChainSnapshotsDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback((snapshots: ChainTerritorySnapshot[], userLockHash: string | null) => {
    if (!checkLiveSessionGuard(deps.liveSessionActiveRef)) return;
    const nations = deps.nationsRef.current;
    logApplyChainSnapshotsStart(snapshots.length, userLockHash, Object.keys(nations).length, Object.keys(deps.gridRef.current).length);
    if (!checkSnapshotsNonEmpty(snapshots)) return;
    const nationNames = Object.keys(nations);
    if (!checkNationsLoaded(nationNames)) return;

    const nextGrid = { ...deps.gridRef.current };
    const stats = applyAllSnapshots(snapshots, deps.settledIsosRef, {
      nextGrid,
      gridBefore: deps.gridRef.current,
      userLockHash,
      nationNames,
      myNation: deps.myNationRef.current,
      myNationColor: deps.myNationColorRef.current,
      nations,
      recordFundFlow: deps.recordFundFlow,
      logTx: deps.logTx,
      showToast: deps.showToast,
    });
    commitOrWarnChainSnapshots(nextGrid, stats, snapshots, {
      gridRef: deps.gridRef,
      setGrid: deps.setGrid,
      nations,
      applySuperpowers: deps.applySuperpowers,
      syncAllTileVisuals: deps.syncAllTileVisuals,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers, deps.syncAllTileVisuals, deps.logTx, deps.showToast, deps.recordFundFlow]);
}
