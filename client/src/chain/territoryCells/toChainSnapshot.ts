import { DecodedTerritoryCell, ownerIdToHex, isUnclaimedOwner } from "../territoryData";
import { ChainTerritorySnapshot } from "./types";

/** Consolidates the snapshot-construction shape shared by fetch and resolve paths. */
export function toChainSnapshot(countryIso: string, outPoint: { txHash: string; index: number }, decoded: DecodedTerritoryCell): ChainTerritorySnapshot {
  return {
    countryIso,
    outPoint,
    listedPriceShannons: decoded.price,
    ownerLockHash: ownerIdToHex(decoded.ownerId),
    nationId: decoded.nationId,
    isUnclaimed: isUnclaimedOwner(decoded.ownerId),
  };
}
