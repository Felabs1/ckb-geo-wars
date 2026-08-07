import { FinalTile } from "../settlement/index.js";

export function logSettleStart(tiles: FinalTile[]): void {
  const summary = tiles.map((t) => `${t.iso}->${t.ownerNation}`).join(", ");
  console.log(`[settle] writing ${tiles.length} tile(s) to CKB: ${summary}`);
}
