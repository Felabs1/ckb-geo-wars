import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";

interface ConfirmFundFlowDeps {
  fundFlowAction: "conquer" | null;
  setShowFundFlow: Dispatch<SetStateAction<boolean>>;
  setFundFlowAction: Dispatch<SetStateAction<"conquer" | null>>;
  userConquerTile: () => void;
}

export function useConfirmFundFlow(deps: ConfirmFundFlowDeps) {
  return useCallback(() => {
    deps.setShowFundFlow(false);
    if (deps.fundFlowAction === "conquer") deps.userConquerTile();
    deps.setFundFlowAction(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.fundFlowAction, deps.userConquerTile]);
}
