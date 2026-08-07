import { useCallback } from "react";
import type { ServerTile } from "../../../../net/gameSocket";

export function useApplyServerBoard(applyServerTile: (t: ServerTile) => void) {
  return useCallback((tiles: ServerTile[]) => {
    tiles.forEach((t) => applyServerTile(t));
  }, [applyServerTile]);
}
