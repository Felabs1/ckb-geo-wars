import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import type { SettledTile } from "../../../../chain/boardState";
import { normalizeMapIso } from "../../../../chain";
import { applySettledTiles } from "./applySettledTiles";
import { commitSettledBoard } from "./commitSettledBoard";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;

interface ApplySettledBoardDeps {
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  settledIsosRef: MutableRefObject<Set<string>>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  applySuperpowers: ApplySuperpowersFn;
  syncAllTileVisuals: () => void;
  logTx: LogTxFn;
}

/**
 * Apply the board that was settled on CKB. This is what makes the game sync
 * across devices: after a Fiber session settles, ANY browser reading the chain
 * lands on the same board.
 */
export function useApplySettledBoard(deps: ApplySettledBoardDeps) {
  return useCallback((tiles: SettledTile[], myLockHash: string | null) => {
    if (tiles.length === 0) return;
    deps.settledIsosRef.current = new Set(tiles.map((t) => normalizeMapIso(t.iso)));
    const nextGrid = { ...deps.gridRef.current };
    const changed = applySettledTiles(tiles, nextGrid, myLockHash, deps.nationsRef.current);
    if (changed === 0) return;
    commitSettledBoard(nextGrid, changed, deps.gridRef, deps.setGrid, deps.nationsRef.current, deps.applySuperpowers, deps.syncAllTileVisuals, deps.logTx);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers, deps.syncAllTileVisuals, deps.logTx]);
}
