import { useCallback } from "react";
import type { GridInitPayload } from "../../../types";
import { InitializeFreshGridDeps, initializeFreshGrid } from "./initializeFreshGrid";

interface InitGridDeps extends InitializeFreshGridDeps {
  syncAllTileVisuals: () => void;
}

export function useInitGrid(deps: InitGridDeps) {
  return useCallback((payload: GridInitPayload) => {
    if (deps.gridReadyRef.current) {
      deps.setPlayableRegionIds(payload.playableRegionIds);
      deps.syncAllTileVisuals();
      return;
    }
    initializeFreshGrid(deps, payload);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers, deps.syncAllTileVisuals]);
}
