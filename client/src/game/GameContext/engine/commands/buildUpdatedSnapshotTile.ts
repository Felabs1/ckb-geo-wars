import type { Tile } from "../../../types";
import type { ChainTerritorySnapshot } from "../../../../chain";

export function buildUpdatedSnapshotTile(tile: Tile, snap: ChainTerritorySnapshot, ownerId: string, ownerNation: string, color: string): Tile {
  return {
    ...tile,
    chain: { outPoint: snap.outPoint, listedPriceShannons: snap.listedPriceShannons, ownerLockHash: snap.ownerLockHash },
    ownerId,
    ownerNation,
    color,
    price: Number(snap.listedPriceShannons) / 100_000_000,
  };
}
