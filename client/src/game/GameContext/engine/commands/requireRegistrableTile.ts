import type { MutableRefObject } from "react";
import type { Tile } from "../../../types";
import type { ChainHandlers } from "../../types";
import { requireSelectedTile } from "./requireSelectedTile";
import { requireNotAlreadyOnChain } from "./requireNotAlreadyOnChain";
import { requireChainHandlers } from "./requireChainHandlers";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function requireRegistrableTile(selectedHexId: string | null, gridRef: MutableRefObject<Record<string, Tile>>, chainHandlersRef: MutableRefObject<ChainHandlers | null>, showToast: ShowToastFn): { tile: Tile; handlers: ChainHandlers } | null {
  const tile = requireSelectedTile(selectedHexId, gridRef);
  if (!tile || !requireNotAlreadyOnChain(tile, showToast)) return null;
  const handlers = requireChainHandlers(chainHandlersRef, showToast);
  return handlers ? { tile, handlers } : null;
}
