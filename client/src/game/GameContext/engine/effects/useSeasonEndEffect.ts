import { useEffect } from "react";
import type { MutableRefObject } from "react";
import type { Tile } from "../../../types";

export function useSeasonEndEffect(seasonTimeRemaining: number, seasonTick: number, initialGridRef: MutableRefObject<Record<string, Tile>>, seasonEndedRef: MutableRefObject<boolean>, resetSeason: () => void): void {
  useEffect(() => {
    if (seasonTimeRemaining <= 0 && Object.keys(initialGridRef.current).length > 0 && !seasonEndedRef.current) {
      seasonEndedRef.current = true;
      resetSeason();
      window.setTimeout(() => { seasonEndedRef.current = false; }, 3000);
    }
  }, [seasonTimeRemaining, seasonTick, resetSeason, initialGridRef, seasonEndedRef]);
}
