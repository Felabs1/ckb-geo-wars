import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug, fetchGeoWarsTerritories } from "../../chain";
import type { ChainTerritorySnapshot } from "../../chain";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";

type ApplyChainSnapshotsFn = (snapshots: ChainTerritorySnapshot[], userLockHash: string | null) => void;

export async function fetchAndApplySnapshots(client: ccc.Client, applyChainSnapshots: ApplyChainSnapshotsFn, refs: ChainIntegrationRefs, reason: string): Promise<void> {
  const snapshots = await fetchGeoWarsTerritories(client);
  chainDebug.step("Sync", `fetched ${snapshots.length} snapshot(s)`, snapshots);
  applyChainSnapshots(snapshots, refs.userLockHashRef.current);
  chainDebug.step("Sync", `complete (${reason})`);
}
