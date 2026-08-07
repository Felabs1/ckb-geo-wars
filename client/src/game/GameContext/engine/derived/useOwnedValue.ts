import { useMemo } from "react";
import type { Tile } from "../../../types";

export function useOwnedValue(grid: Record<string, Tile>): number {
  return useMemo(() => {
    return Object.values(grid)
      .filter((t) => t.ownerId === "You")
      .reduce((sum, t) => sum + t.price, 0);
  }, [grid]);
}
