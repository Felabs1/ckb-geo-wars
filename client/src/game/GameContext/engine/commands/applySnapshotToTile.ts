import type { Tile, Nation } from "../../../types";
import type { ChainTerritorySnapshot } from "../../../../chain";
import { resolveOwnerId, chainDebug } from "../../../../chain";
import { detectAndRecordLiquidation, LiquidationDeps } from "./detectAndRecordLiquidation";
import { resolveSnapshotOwnerNation } from "./resolveSnapshotOwnerNation";
import { resolveSnapshotColor } from "./resolveSnapshotColor";
import { buildUpdatedSnapshotTile } from "./buildUpdatedSnapshotTile";

export interface ApplySnapshotToTileArgs extends LiquidationDeps {
  tile: Tile;
  tileId: string;
  prevTile: Tile | undefined;
  snap: ChainTerritorySnapshot;
  userLockHash: string | null;
  nationNames: string[];
  myNation: string;
  myNationColor: string;
  nations: Record<string, Nation>;
}

export function applySnapshotToTile(a: ApplySnapshotToTileArgs): Tile {
  const ownerId = resolveOwnerId(a.snap.ownerLockHash, a.userLockHash, a.snap.isUnclaimed);
  const isPlayerOwner = ownerId === "You";
  chainDebug.step("Grid", `apply snap → ${a.tile.name} (${a.tileId})`, { countryIso: a.snap.countryIso, outPoint: a.snap.outPoint, listedPriceShannons: a.snap.listedPriceShannons, isUnclaimed: a.snap.isUnclaimed, ownerId, prevOwnerId: a.prevTile?.ownerId });
  detectAndRecordLiquidation(a.tile, a.prevTile, a.snap, a.userLockHash, isPlayerOwner, a);
  const ownerNation = resolveSnapshotOwnerNation(a.snap, a.nationNames, a.tile, isPlayerOwner, a.myNation);
  const color = resolveSnapshotColor(ownerNation, isPlayerOwner, a.myNationColor, a.nations);
  return buildUpdatedSnapshotTile(a.tile, a.snap, ownerId, ownerNation, color);
}
