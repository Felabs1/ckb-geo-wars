import { Cursor } from "./Cursor.js";
import { V1Tile } from "./v2/V1BoardState.js";
import { NONE } from "./constants.js";
import { readTileFields } from "./readTileFields.js";

export function readOneTile(cursor: Cursor, nations: string[], owners: string[]): V1Tile {
  const f = readTileFields(cursor);
  return {
    iso: f.iso,
    ownerLockHash: f.ownerIdx === NONE ? null : owners[f.ownerIdx] ?? null,
    nation: f.nationIdx === NONE ? "Unclaimed" : nations[f.nationIdx] ?? "Unclaimed",
    price: f.price,
  };
}
