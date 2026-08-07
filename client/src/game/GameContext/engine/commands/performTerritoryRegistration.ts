import type { MutableRefObject } from "react";
import type { Tile } from "../../../types";
import type { ChainHandlers } from "../../types";
import { chainDebug } from "../../../../chain";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type SetChainPendingFn = (v: boolean) => void;

/**
 * Bounded exception (see refactor plan): the try/catch/finally here must not
 * be split further — `finally { setChainPending(false) }` must always fire.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export async function performTerritoryRegistration(tile: Tile, selectedHexId: string, gridRef: MutableRefObject<Record<string, Tile>>, handlers: ChainHandlers, showToast: ShowToastFn, setChainPending: SetChainPendingFn): Promise<void> {
  try {
    await handlers.syncFromChain();
    const fresh = gridRef.current[selectedHexId];
    if (fresh?.chain) {
      chainDebug.warn("UI", "register aborted — chain sync found existing cell", fresh.chain);
      showToast(`${fresh.name} is already on chain`, "info");
      return;
    }
    await handlers.bootstrapTerritory(fresh ?? tile);
  } catch (err) {
    chainDebug.error("UI", "registerTerritoryOnChain failed", err, { tileId: tile.id });
    showToast(err instanceof Error ? err.message : "Registration failed", "error");
  } finally {
    setChainPending(false);
  }
}
