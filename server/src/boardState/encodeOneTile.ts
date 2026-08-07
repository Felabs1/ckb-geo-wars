import { StateTile } from "./types.js";
import { NONE } from "./constants.js";

export function encodeOneTile(tile: StateTile, owners: string[], nations: string[]): number[] {
  const iso = new TextEncoder().encode(tile.iso.toUpperCase().padEnd(2, " ").slice(0, 2));
  const price = new Uint8Array(8);
  new DataView(price.buffer).setBigUint64(0, tile.price, true);
  const ownerIdx = tile.ownerLockHash ? owners.indexOf(tile.ownerLockHash) : NONE;
  const nationIdx = tile.nation && tile.nation !== "Unclaimed" ? nations.indexOf(tile.nation) : NONE;
  return [iso[0], iso[1], ownerIdx, nationIdx, ...price];
}
