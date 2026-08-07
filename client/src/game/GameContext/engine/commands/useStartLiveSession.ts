import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import type { GameSocket, ServerTile, DeltaContext } from "../../../../net/gameSocket";
import { openGameSocket } from "../../../../net/gameSocket";
import { resetForLiveSession } from "./resetForLiveSession";
import { buildGameSocketEvents } from "./buildGameSocketEvents";
import { activateLiveSessionRefs } from "./activateLiveSessionRefs";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

interface StartLiveSessionDeps {
  gameSocketRef: MutableRefObject<GameSocket | null>;
  myServerIdRef: MutableRefObject<string | null>;
  liveSessionActiveRef: MutableRefObject<boolean>;
  initialGridRef: MutableRefObject<Record<string, Tile>>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  setIsSimulating: Dispatch<SetStateAction<boolean>>;
  setSettlementTx: Dispatch<SetStateAction<string | null>>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  setLivePlayers: Dispatch<SetStateAction<number>>;
  setLiveSessionActive: Dispatch<SetStateAction<boolean>>;
  applySuperpowers: ApplySuperpowersFn;
  applyServerBoard: (tiles: ServerTile[]) => void;
  applyServerTile: (tile: ServerTile, ctx?: DeltaContext) => void;
  showToast: ShowToastFn;
}

export function useStartLiveSession(deps: StartLiveSessionDeps) {
  return useCallback((nation: string, address?: string) => {
    if (deps.gameSocketRef.current) return;
    resetForLiveSession(deps);
    const socket = openGameSocket(buildGameSocketEvents(deps));
    activateLiveSessionRefs(socket, deps.gameSocketRef, deps.liveSessionActiveRef, deps.setLiveSessionActive);
    socket.join(nation, address, Object.keys(deps.nationsRef.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applyServerBoard, deps.applyServerTile, deps.showToast, deps.applySuperpowers]);
}
