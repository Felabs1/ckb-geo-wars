import type { MutableRefObject } from "react";
import { SEASON_DURATION_MS } from "../../../economy";

export function useSeasonProgress(seasonStart: number, seasonProgressRef: MutableRefObject<number>) {
  const seasonTimeRemaining = Math.max(0, SEASON_DURATION_MS - (Date.now() - seasonStart));
  const seasonProgress = Math.min(1, (Date.now() - seasonStart) / SEASON_DURATION_MS);
  seasonProgressRef.current = seasonProgress;
  return { seasonTimeRemaining, seasonProgress };
}
