import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";

interface OpenConquerPreviewDeps {
  liveSessionActive: boolean; canConquer: boolean; canExecute: boolean; useChain: boolean; userLockHash: string | null;
  setFundFlowAction: Dispatch<SetStateAction<"conquer" | "register" | null>>; setShowFundFlow: Dispatch<SetStateAction<boolean>>;
  userConquerTile: () => void;
}

export function useOpenConquerPreview(deps: OpenConquerPreviewDeps) {
  return useCallback(() => {
    if (deps.liveSessionActive) { if (deps.canConquer) deps.userConquerTile(); return; }
    if (!deps.canExecute) return;
    if (deps.useChain && deps.userLockHash) { deps.setFundFlowAction("conquer"); deps.setShowFundFlow(true); return; }
    deps.userConquerTile();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.liveSessionActive, deps.canConquer, deps.canExecute, deps.useChain, deps.userLockHash, deps.userConquerTile]);
}
