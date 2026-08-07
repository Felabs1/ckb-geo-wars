import { readOneTile } from "./readOneTile.js";
export function readTiles(cursor, nations, owners) {
    const count = cursor.view.getUint16(cursor.pos, true);
    cursor.pos += 2;
    const tiles = [];
    for (let i = 0; i < count; i++)
        tiles.push(readOneTile(cursor, nations, owners));
    return tiles;
}
