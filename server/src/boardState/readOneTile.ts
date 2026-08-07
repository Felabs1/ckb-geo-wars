import { Cursor } from "./Cursor.js";
import { StateTile } from "./types.js";
import { NONE } from "./constants.js";
import { readTileFields } from "./readTileFields.js";

export function readOneTile(cursor: Cursor, nations: string[], owners: string[]): StateTile {
  const f = readTileFields(cursor);
  return {
    iso: f.iso,
    ownerLockHash: f.ownerIdx === NONE ? null : owners[f.ownerIdx] ?? null,
    nation: f.nationIdx === NONE ? "Unclaimed" : nations[f.nationIdx] ?? "Unclaimed",
    price: f.price,
  };
}
