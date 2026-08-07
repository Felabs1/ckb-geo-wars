import type { Tile } from "../../../types";
import type { ChainHandlers } from "../../types";
import { chainDebug } from "../../../../chain";
import { applyOptimisticChainFlip } from "./applyOptimisticChainFlip";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type SetChainPendingFn = (v: boolean) => void;
type ApplyLocalChainConquestFn = (tileId: string, homeNation: string, userLockHash: string, listedPriceShannons: bigint) => void;

/**
 * Bounded exception (see refactor plan): the try/catch/finally here —
 * especially `finally { setChainPending(false) }`, which must fire regardless
 * of outcome — must not be split further.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export async function conquerViaChainHandlers(tile: Tile, homeNation: string, handlers: ChainHandlers, applyLocalChainConquest: ApplyLocalChainConquestFn, showToast: ShowToastFn, setChainPending: SetChainPendingFn): Promise<void> {
  setChainPending(true);
  try {
    await applyOptimisticChainFlip(tile, homeNation, handlers, applyLocalChainConquest);
    await handlers.conquerTerritory(tile, homeNation);
  } catch (err) {
    chainDebug.error("UI", "conquerTerritory handler failed", err, { tileId: tile.id });
    showToast(err instanceof Error ? err.message : "Conquest failed", "error");
    await handlers.syncFromChain();
  } finally {
    setChainPending(false);
  }
}
