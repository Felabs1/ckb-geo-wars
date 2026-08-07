import type { Tile } from "../../../types";
import type { ChainHandlers } from "../../types";

type ApplyLocalChainConquestFn = (tileId: string, homeNation: string, userLockHash: string, listedPriceShannons: bigint) => void;

/** Paint the conquest instantly so the player isn't staring at a frozen tile
 * through the sign+submit round-trip; reconciled by syncFromChain on failure. */
export async function applyOptimisticChainFlip(tile: Tile, homeNation: string, handlers: ChainHandlers, applyLocalChainConquest: ApplyLocalChainConquestFn): Promise<void> {
  if (!tile.chain) return;
  const lockHash = (await handlers.getUserLockHash()) ?? tile.chain.ownerLockHash;
  applyLocalChainConquest(tile.id, homeNation, lockHash, tile.chain.listedPriceShannons);
}
