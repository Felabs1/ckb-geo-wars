import { isUnclaimedOwner, DecodedTerritoryCell } from "../territoryData";
import { nationNameFromId } from "../nationIds";
import { ChainConquestBreakdown, computeChainConquestBreakdown } from "../chainEconomy";

export interface ConquestContext {
  wasUnclaimed: boolean;
  victimOwnerLockHash: string | null;
  victimNation: string;
  breakdown: ChainConquestBreakdown;
}

export function computeConquestContext(decoded: DecodedTerritoryCell, currentOwnerHex: string, nationNames: string[]): ConquestContext {
  const wasUnclaimed = isUnclaimedOwner(decoded.ownerId);
  const victimOwnerLockHash = wasUnclaimed ? null : currentOwnerHex;
  const victimNation = nationNameFromId(decoded.nationId, nationNames) ?? "Unclaimed";
  const breakdown = computeChainConquestBreakdown(decoded.price);
  return { wasUnclaimed, victimOwnerLockHash, victimNation, breakdown };
}
