import { useCallback } from "react";

interface OpenConquerPreviewDeps {
  liveSessionActive: boolean; canConquer: boolean; canExecute: boolean; userConquerTile: () => void;
}

export function useOpenConquerPreview(deps: OpenConquerPreviewDeps) {
  return useCallback(() => {
    if (deps.liveSessionActive) { if (deps.canConquer) deps.userConquerTile(); return; }
    if (!deps.canExecute) return;
    deps.userConquerTile();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.liveSessionActive, deps.canConquer, deps.canExecute, deps.userConquerTile]);
}
