import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation, Bot, GridInitPayload } from "../../../types";
import { buildInitialBots } from "./buildInitialBots";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;

export interface InitializeFreshGridDeps {
  gridReadyRef: MutableRefObject<boolean>;
  initialGridRef: MutableRefObject<Record<string, Tile>>;
  botsRef: MutableRefObject<Bot[]>;
  setGridReady: Dispatch<SetStateAction<boolean>>;
  setNations: Dispatch<SetStateAction<Record<string, Nation>>>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  setPlayableRegionIds: Dispatch<SetStateAction<string[]>>;
  applySuperpowers: ApplySuperpowersFn;
}

export function initializeFreshGrid(deps: InitializeFreshGridDeps, payload: GridInitPayload): void {
  deps.gridReadyRef.current = true;
  deps.setGridReady(true);
  deps.setNations(payload.nations);
  deps.setGrid(payload.tiles);
  deps.setPlayableRegionIds(payload.playableRegionIds);
  deps.initialGridRef.current = JSON.parse(JSON.stringify(payload.tiles)) as Record<string, Tile>;
  deps.botsRef.current = buildInitialBots(payload.nations);
  deps.applySuperpowers(payload.tiles, payload.nations);
}
