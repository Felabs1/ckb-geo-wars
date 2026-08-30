import { useCallback } from "react";
import type { UserConquerTileDeps } from "./UserConquerTileDeps";
import { guardPledgeAndSelection } from "./guardPledgeAndSelection";
import { dispatchConquest } from "./dispatchConquest";

export function useUserConquerTile(deps: UserConquerTileDeps) {
  return useCallback(() => {
    const tile = guardPledgeAndSelection(deps.myNationRef, deps.selectedHexId, deps.gridRef, deps.showToast);
    if (tile) dispatchConquest(tile, deps);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.selectedHexId, deps.wallet, deps.executeConquest, deps.showToast, deps.getConquestCost]);
}
