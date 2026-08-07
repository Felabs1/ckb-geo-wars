import { Tile } from "../../game/types";
import { chainDebug } from "../debugLog";

export function throwNotLiveYet(tile: Tile, iso: string, maxAttempts: number): never {
  chainDebug.error("Conquer", "cell never became live", undefined, { tileId: tile.id, iso, maxAttempts });
  throw new Error(`Territory cell for ${tile.name} is not live yet — wait a few seconds after register, then try again`);
}
