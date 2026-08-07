import { GameSocketEvents } from "./types";
import { RawServerMessage } from "./parseServerMessage";

export function dispatchDelta(events: Partial<GameSocketEvents>, msg: RawServerMessage): void {
  if (!msg.tile) return;
  events.delta?.(msg.tile, {
    buyerId: msg.buyerId ?? msg.tile.ownerId,
    prevOwnerId: msg.prevOwnerId ?? "System",
    prevOwnerNation: msg.prevOwnerNation ?? "Unclaimed",
    listedPrice: msg.listedPrice ?? 0,
  });
}
