import { Cursor } from "../Cursor.js";
import type { StateTile } from "../types.js";
import type { LockRef } from "../../identity/index.js";
import { readOneTile } from "./readOneTile.js";
import { readU16LE } from "./readU16LE.js";

export function readTiles(cursor: Cursor, owners: LockRef[], nations: string[]): StateTile[] {
  const count = readU16LE(cursor);
  const tiles: StateTile[] = [];
  for (let i = 0; i < count; i++) tiles.push(readOneTile(cursor, owners, nations));
  return tiles;
}
