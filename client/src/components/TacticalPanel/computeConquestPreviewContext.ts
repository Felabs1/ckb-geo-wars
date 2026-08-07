import { computeChainConquestBreakdown } from "../../chain";
import { computeTopSuperpowers } from "../../game/economy";
import type { Tile, Nation } from "../../game/types";
import { computeWasUnclaimed } from "./computeWasUnclaimed";
import { computeTributeRecipients } from "./computeTributeRecipients";
import { computePoolPerNation } from "./computePoolPerNation";

export function computeConquestPreviewContext(tile: Tile, nations: Record<string, Nation>, grid: Record<string, Tile>, myNation: string) {
  const listedShannons = tile.chain!.listedPriceShannons;
  const breakdown = computeChainConquestBreakdown(listedShannons);
  const wasUnclaimed = computeWasUnclaimed(tile);
  const sellerLock = wasUnclaimed ? null : tile.chain!.ownerLockHash;
  const hotspotsAfter = computeTopSuperpowers(grid, Object.keys(nations));
  const tributeRecipients = computeTributeRecipients(hotspotsAfter, myNation, grid, computePoolPerNation(breakdown, hotspotsAfter));
  return { listedShannons, wasUnclaimed, sellerLock, tributeRecipients };
}
