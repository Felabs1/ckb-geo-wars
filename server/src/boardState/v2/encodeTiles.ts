import type { StateTile } from "../types.js";
import type { LockRef } from "../../identity/index.js";
import { encodeOneTile } from "./encodeOneTile.js";
import { u16le } from "./u16le.js";

export function encodeTiles(tiles: StateTile[], owners: LockRef[], nations: string[]): number[] {
  const out: number[] = [...u16le(tiles.length)];
  for (const t of tiles) out.push(...encodeOneTile(t, owners, nations));
  return out;
}
