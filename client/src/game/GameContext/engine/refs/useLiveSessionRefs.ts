import { useRef } from "react";
import type { GameSocket } from "../../../../net/gameSocket";

export function useLiveSessionRefs() {
  const gameSocketRef = useRef<GameSocket | null>(null);
  const myServerIdRef = useRef<string | null>(null);
  const liveSessionActiveRef = useRef(false);
  const settledIsosRef = useRef<Set<string>>(new Set());
  return { gameSocketRef, myServerIdRef, liveSessionActiveRef, settledIsosRef };
}
