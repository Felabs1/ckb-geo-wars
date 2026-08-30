import type { StateTile } from "../types.js";
import type { LockRef } from "../../identity/index.js";
import { NONE_OWNER, NONE_NATION } from "./constants.js";
import { ownerIndexOf } from "./ownerIndexOf.js";
import { u16le } from "./u16le.js";
import { u64le } from "./u64le.js";

export function encodeOneTile(tile: StateTile, owners: LockRef[], nations: string[]): number[] {
  const iso = new TextEncoder().encode(tile.iso.toUpperCase().padEnd(2, " ").slice(0, 2));
  const ownerIdx = tile.owner ? ownerIndexOf(tile.owner, owners) : NONE_OWNER;
  const nationIdx = tile.nation && tile.nation !== "Unclaimed" ? nations.indexOf(tile.nation) : NONE_NATION;
  return [iso[0], iso[1], ...u16le(ownerIdx), nationIdx, ...u64le(tile.price)];
}
