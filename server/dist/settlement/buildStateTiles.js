import { buildOneStateTile } from "./buildOneStateTile.js";
export async function buildStateTiles(finalTiles, c) {
    const tiles = [];
    for (const t of finalTiles)
        tiles.push(await buildOneStateTile(t, c));
    return tiles;
}
