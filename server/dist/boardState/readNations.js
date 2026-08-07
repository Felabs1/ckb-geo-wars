export function readNations(cursor) {
    const count = cursor.bytes[cursor.pos++];
    const nations = [];
    for (let i = 0; i < count; i++) {
        const len = cursor.bytes[cursor.pos++];
        nations.push(new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + len)));
        cursor.pos += len;
    }
    return nations;
}
