import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import type { ServerTile, DeltaContext } from "../../../../net/gameSocket";
import { findTileIdByIso } from "./findTileIdByIso";
import { buildServerUpdatedTile } from "./buildServerUpdatedTile";
import { commitServerTileUpdate } from "./commitServerTileUpdate";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type TileVisualFn = (tile: Tile, nations: Record<string, Nation>) => void;

interface ApplyServerTileDeps {
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  myServerIdRef: MutableRefObject<string | null>;
  tileVisualRef: MutableRefObject<TileVisualFn | null>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  applySuperpowers: ApplySuperpowersFn;
}

export function useApplyServerTile(deps: ApplyServerTileDeps) {
  return useCallback((st: ServerTile, _ctx?: DeltaContext) => {
    const tileId = findTileIdByIso(Object.keys(deps.gridRef.current), st.iso);
    if (!tileId) return;
    const updated = buildServerUpdatedTile(deps.gridRef.current[tileId], st, deps.myServerIdRef.current, deps.nationsRef.current);
    const nextGrid = { ...deps.gridRef.current, [tileId]: updated };
    commitServerTileUpdate(nextGrid, updated, deps.gridRef, deps.setGrid, deps.nationsRef.current, deps.applySuperpowers, deps.tileVisualRef);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers]);
}
