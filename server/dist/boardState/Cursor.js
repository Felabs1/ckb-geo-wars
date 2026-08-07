export function createCursor(bytes, startPos) {
    return { bytes, view: new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), pos: startPos };
}
