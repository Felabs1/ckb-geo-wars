import { chainDebug } from "../../../../chain";

export function logApplyChainSnapshotsStart(snapshotCount: number, userLockHash: string | null, nationCount: number, gridTileCount: number): void {
  chainDebug.step("Grid", "applyChainSnapshots", { snapshotCount, hasUserLockHash: Boolean(userLockHash), nationCount, gridTileCount });
}
