import { Cursor } from "../Cursor";
import type { LockRef, SettledTile } from "../types";
import { readOneTile } from "./readOneTile";
import { readU16LE } from "./readU16LE";

export function readTiles(cursor: Cursor, owners: LockRef[], nations: string[]): SettledTile[] {
  const count = readU16LE(cursor);
  const tiles: SettledTile[] = [];
  for (let i = 0; i < count; i++) tiles.push(readOneTile(cursor, owners, nations));
  return tiles;
}
