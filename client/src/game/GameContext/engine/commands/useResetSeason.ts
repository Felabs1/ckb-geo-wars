import { useCallback } from "react";
import type { MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import { resetSeasonState, ResetSeasonStateSetters } from "./resetSeasonState";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

interface ResetSeasonDeps extends ResetSeasonStateSetters {
  initialGridRef: MutableRefObject<Record<string, Tile>>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  applySuperpowers: ApplySuperpowersFn;
  logTx: LogTxFn;
  showToast: ShowToastFn;
}

export function useResetSeason(deps: ResetSeasonDeps) {
  return useCallback(() => {
    const fresh = JSON.parse(JSON.stringify(deps.initialGridRef.current)) as Record<string, Tile>;
    deps.gridRef.current = fresh;
    resetSeasonState(deps, fresh);
    deps.applySuperpowers(fresh, deps.nationsRef.current);
    deps.logTx("== SEASON RESET · Map reset (your pledge is kept) ==", "text-emerald-500 font-bold");
    deps.showToast("New season — map reset, pledge retained", "info");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers, deps.logTx, deps.showToast]);
}
