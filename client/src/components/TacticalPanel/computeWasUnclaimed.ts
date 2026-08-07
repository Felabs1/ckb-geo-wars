import { isUnclaimedOwner, lockHashHexToOwnerId } from "../../chain/territoryData";
import type { Tile } from "../../game/types";

export function computeWasUnclaimed(tile: Tile): boolean {
  return tile.ownerNation === "Unclaimed" || isUnclaimedOwner(lockHashHexToOwnerId(tile.chain!.ownerLockHash));
}
