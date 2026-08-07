import { ClientInfo, ConquestResolution } from "./types.js";
import { broadcast } from "./broadcast.js";

type Won = Extract<ConquestResolution, { ok: true }>;

export function broadcastConquest(player: ClientInfo, iso: string | undefined, result: Won): void {
  console.log(`[conquer] iso=${iso} by=${player.id} nation=${result.tile.ownerNation} price=${result.tile.price}`);
  broadcast({ t: "delta", tile: result.tile, buyerId: player.id, prevOwnerId: result.prevOwnerId, prevOwnerNation: result.prevOwnerNation, listedPrice: result.listedPrice });
}
