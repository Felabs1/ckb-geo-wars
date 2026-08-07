import type { MutableRefObject, Dispatch, SetStateAction } from "react";
import type { ServerTile, DeltaContext, GameSocketEvents } from "../../../../net/gameSocket";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export interface BuildGameSocketEventsDeps {
  myServerIdRef: MutableRefObject<string | null>;
  applyServerBoard: (tiles: ServerTile[]) => void;
  applyServerTile: (tile: ServerTile, ctx?: DeltaContext) => void;
  setLivePlayers: Dispatch<SetStateAction<number>>;
  showToast: ShowToastFn;
  setSettlementTx: Dispatch<SetStateAction<string | null>>;
}

/** Flat table of trivial event-to-callback delegations — see refactor plan's
 * documented-exception convention for dispatch tables like this one. */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function buildGameSocketEvents(deps: BuildGameSocketEventsDeps): Partial<GameSocketEvents> {
  return {
    welcome: (id) => { deps.myServerIdRef.current = id; },
    board: (tiles) => deps.applyServerBoard(tiles),
    delta: (tile, ctx) => deps.applyServerTile(tile, ctx),
    players: (count) => deps.setLivePlayers(count),
    connecting: (attempt, max) => deps.showToast(`Waking the game server… (${attempt}/${max})`, "info"),
    rejected: (_iso, reason) => deps.showToast(reason, "warning"),
    settled: (txHash) => { deps.setSettlementTx(txHash); deps.showToast("Board settled on CKB", "success"); },
    settleError: (reason) => deps.showToast(`Settlement failed: ${reason}`, "error"),
    settleInfo: (message) => deps.showToast(message, "info"),
    error: (message) => deps.showToast(message, "error"),
  };
}
