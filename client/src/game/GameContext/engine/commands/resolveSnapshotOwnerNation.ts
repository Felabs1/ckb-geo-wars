import type { Tile } from "../../../types";
import type { ChainTerritorySnapshot } from "../../../../chain";
import { resolveOwnerNationFromSnap } from "../../../../chain/nationIds";

export function resolveSnapshotOwnerNation(snap: ChainTerritorySnapshot, nationNames: string[], tile: Tile, isPlayerOwner: boolean, myNation: string): string {
  const resolved = resolveOwnerNationFromSnap(snap, nationNames, { existingOwnerNation: tile.ownerNation, playerHomeNation: myNation, isPlayerOwner });
  if (snap.isUnclaimed || resolved !== "Unclaimed") return resolved;
  return tile.ownerNation !== "Unclaimed" ? tile.ownerNation : myNation || tile.ownerNation;
}
