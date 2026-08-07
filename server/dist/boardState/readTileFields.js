export function readTileFields(cursor) {
    const iso = new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + 2)).trim().toUpperCase();
    cursor.pos += 2;
    const ownerIdx = cursor.bytes[cursor.pos++];
    const nationIdx = cursor.bytes[cursor.pos++];
    const price = cursor.view.getBigUint64(cursor.pos, true);
    cursor.pos += 8;
    return { iso, ownerIdx, nationIdx, price };
}
