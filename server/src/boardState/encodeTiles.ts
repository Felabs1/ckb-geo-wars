import { StateTile } from "./types.js";
import { encodeOneTile } from "./encodeOneTile.js";

export function encodeTiles(tiles: StateTile[], owners: string[], nations: string[]): number[] {
  const count = new Uint8Array(2);
  new DataView(count.buffer).setUint16(0, tiles.length, true);
  const out: number[] = [...count];
  for (const t of tiles) out.push(...encodeOneTile(t, owners, nations));
  return out;
}
