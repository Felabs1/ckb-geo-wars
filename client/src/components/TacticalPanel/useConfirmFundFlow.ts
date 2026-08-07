import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";

interface ConfirmFundFlowDeps {
  fundFlowAction: "conquer" | "register" | null;
  setShowFundFlow: Dispatch<SetStateAction<boolean>>;
  setFundFlowAction: Dispatch<SetStateAction<"conquer" | "register" | null>>;
  registerTerritoryOnChain: () => void;
  userConquerTile: () => void;
}

export function useConfirmFundFlow(deps: ConfirmFundFlowDeps) {
  return useCallback(() => {
    deps.setShowFundFlow(false);
    if (deps.fundFlowAction === "register") deps.registerTerritoryOnChain();
    else if (deps.fundFlowAction === "conquer") deps.userConquerTile();
    deps.setFundFlowAction(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.fundFlowAction, deps.registerTerritoryOnChain, deps.userConquerTile]);
}
