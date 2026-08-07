import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { GameSocket } from "../../../../net/gameSocket";

export function activateLiveSessionRefs(socket: GameSocket, gameSocketRef: MutableRefObject<GameSocket | null>, liveSessionActiveRef: MutableRefObject<boolean>, setLiveSessionActive: Dispatch<SetStateAction<boolean>>): void {
  gameSocketRef.current = socket;
  liveSessionActiveRef.current = true;
  setLiveSessionActive(true);
}
