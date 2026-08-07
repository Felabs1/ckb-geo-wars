import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { GameSocket } from "../../../../net/gameSocket";

interface EndLiveSessionDeps {
  gameSocketRef: MutableRefObject<GameSocket | null>;
  myServerIdRef: MutableRefObject<string | null>;
  liveSessionActiveRef: MutableRefObject<boolean>;
  setLiveSessionActive: Dispatch<SetStateAction<boolean>>;
  setLivePlayers: Dispatch<SetStateAction<number>>;
}

export function useEndLiveSession(deps: EndLiveSessionDeps) {
  return useCallback(() => {
    deps.gameSocketRef.current?.close();
    deps.gameSocketRef.current = null;
    deps.myServerIdRef.current = null;
    deps.liveSessionActiveRef.current = false;
    deps.setLiveSessionActive(false);
    deps.setLivePlayers(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, []);
}
