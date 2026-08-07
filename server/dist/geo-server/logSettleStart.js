export function logSettleStart(tiles) {
    const summary = tiles.map((t) => `${t.iso}->${t.ownerNation}`).join(", ");
    console.log(`[settle] writing ${tiles.length} tile(s) to CKB: ${summary}`);
}
