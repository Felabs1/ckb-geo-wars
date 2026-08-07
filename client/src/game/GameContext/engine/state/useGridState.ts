import { useState } from "react";
import type { Tile } from "../../../types";

export function useGridState() {
  const [grid, setGrid] = useState<Record<string, Tile>>({});
  const [playableRegionIds, setPlayableRegionIds] = useState<string[]>([]);
  const [gridReady, setGridReady] = useState(false);
  return { grid, setGrid, playableRegionIds, setPlayableRegionIds, gridReady, setGridReady };
}
