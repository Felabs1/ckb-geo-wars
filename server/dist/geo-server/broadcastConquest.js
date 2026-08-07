import { broadcast } from "./broadcast.js";
export function broadcastConquest(player, iso, result) {
    console.log(`[conquer] iso=${iso} by=${player.id} nation=${result.tile.ownerNation} price=${result.tile.price}`);
    broadcast({ t: "delta", tile: result.tile, buyerId: player.id, prevOwnerId: result.prevOwnerId, prevOwnerNation: result.prevOwnerNation, listedPrice: result.listedPrice });
}
