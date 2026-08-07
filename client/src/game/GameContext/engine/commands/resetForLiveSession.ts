import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import { TESTNET_STORAGE_KEY } from "../../persistence";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;

export interface ResetForLiveSessionDeps {
  setIsSimulating: Dispatch<SetStateAction<boolean>>;
  setSettlementTx: Dispatch<SetStateAction<string | null>>;
  initialGridRef: MutableRefObject<Record<string, Tile>>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  applySuperpowers: ApplySuperpowersFn;
}

/** Entering a live session leaves testnet mode and wipes any stale board; the
 * authoritative server board is applied on top via the socket's "board" event. */
export function resetForLiveSession(deps: ResetForLiveSessionDeps): void {
  deps.setIsSimulating(false);
  sessionStorage.setItem(TESTNET_STORAGE_KEY, "false");
  deps.setSettlementTx(null);
  const fresh = JSON.parse(JSON.stringify(deps.initialGridRef.current)) as Record<string, Tile>;
  deps.gridRef.current = fresh;
  deps.setGrid(fresh);
  deps.applySuperpowers(fresh, deps.nationsRef.current);
}
