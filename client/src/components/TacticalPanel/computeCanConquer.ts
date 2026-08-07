import type { Tile } from "../../game/types";

export function computeCanConquer(tile: Tile | null, hasPledged: boolean, alreadyOwned: boolean, isOnChain: boolean, liveSessionActive: boolean): boolean {
  return Boolean(tile && hasPledged && !alreadyOwned && (isOnChain || liveSessionActive));
}
