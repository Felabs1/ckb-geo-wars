import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import { buildLocallyConqueredTile } from "./buildLocallyConqueredTile";
import { commitGridUpdate } from "./commitGridUpdate";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;

interface ApplyLocalChainConquestDeps {
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  myNationColorRef: MutableRefObject<string>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  applySuperpowers: ApplySuperpowersFn;
  syncAllTileVisuals: () => void;
}

export function useApplyLocalChainConquest(deps: ApplyLocalChainConquestDeps) {
  return useCallback((tileId: string, homeNation: string, userLockHash: string, listedPriceShannons: bigint) => {
    const tile = deps.gridRef.current[tileId];
    if (!tile?.chain) return;
    const updated = buildLocallyConqueredTile(tile, homeNation, userLockHash, listedPriceShannons, deps.myNationColorRef.current, deps.nationsRef.current);
    const nextGrid = { ...deps.gridRef.current, [tileId]: updated };
    commitGridUpdate(nextGrid, deps.gridRef, deps.setGrid, deps.nationsRef.current, deps.applySuperpowers, deps.syncAllTileVisuals);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers, deps.syncAllTileVisuals]);
}
