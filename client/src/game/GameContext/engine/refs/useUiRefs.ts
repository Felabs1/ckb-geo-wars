import { useRef } from "react";
import type { Tile, Nation } from "../../../types";
import type { ChainHandlers } from "../../types";

export function useUiRefs() {
  const tileVisualRef = useRef<((tile: Tile, nations: Record<string, Nation>) => void) | null>(null);
  const chainHandlersRef = useRef<ChainHandlers | null>(null);
  const seasonEndedRef = useRef(false);
  const totalTxRef = useRef(0);
  return { tileVisualRef, chainHandlersRef, seasonEndedRef, totalTxRef };
}
