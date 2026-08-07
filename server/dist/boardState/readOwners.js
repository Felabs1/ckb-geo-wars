import { bytesToHex } from "./bytesToHex.js";
export function readOwners(cursor) {
    const count = cursor.bytes[cursor.pos++];
    const owners = [];
    for (let i = 0; i < count; i++) {
        owners.push(bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + 32)));
        cursor.pos += 32;
    }
    return owners;
}
