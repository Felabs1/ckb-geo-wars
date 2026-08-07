import { MULTIPLIER } from "./constants.js";
import { board } from "./state.js";
export function applyConquest(player, iso, nation, listedPrice) {
    const tile = { iso, ownerId: player.id, ownerNation: nation, price: listedPrice * MULTIPLIER };
    board.set(iso, tile);
    return tile;
}
