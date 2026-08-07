export function encodeTimestamp(ts) {
    const out = new Uint8Array(8);
    new DataView(out.buffer).setBigUint64(0, BigInt(ts), true);
    return out;
}
