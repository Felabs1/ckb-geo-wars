import { useCallback } from "react";
import type { MutableRefObject } from "react";
import type { GameSocket } from "../../../../net/gameSocket";

/** Trigger the once-per-game on-chain settlement of the final board. */
export function useSettleGame(gameSocketRef: MutableRefObject<GameSocket | null>) {
  return useCallback(() => {
    gameSocketRef.current?.settle();
  }, [gameSocketRef]);
}
