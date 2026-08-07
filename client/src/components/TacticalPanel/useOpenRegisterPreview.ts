import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";

interface OpenRegisterPreviewDeps {
  canRegister: boolean; chainPending: boolean; userLockHash: string | null;
  setFundFlowAction: Dispatch<SetStateAction<"conquer" | "register" | null>>; setShowFundFlow: Dispatch<SetStateAction<boolean>>;
  registerTerritoryOnChain: () => void;
}

export function useOpenRegisterPreview(deps: OpenRegisterPreviewDeps) {
  return useCallback(() => {
    if (!deps.canRegister || deps.chainPending) return;
    if (deps.userLockHash) { deps.setFundFlowAction("register"); deps.setShowFundFlow(true); return; }
    deps.registerTerritoryOnChain();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.canRegister, deps.chainPending, deps.userLockHash, deps.registerTerritoryOnChain]);
}
