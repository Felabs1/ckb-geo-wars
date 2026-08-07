import type { Tile } from "../../../types";
import { chainDebug } from "../../../../chain";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function requireNotAlreadyOnChain(tile: Tile, showToast: ShowToastFn): boolean {
  if (!tile.chain) return true;
  chainDebug.warn("UI", "register blocked — tile.chain already set locally", tile.chain);
  showToast(`${tile.name} is already on chain`, "info");
  return false;
}
