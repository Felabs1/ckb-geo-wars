import { Cursor } from "./Cursor";
import { SettledTile } from "./types";
import { NONE } from "./constants";
import { readTileFields } from "./readTileFields";

export function readOneTile(cursor: Cursor, nations: string[], owners: string[]): SettledTile {
  const f = readTileFields(cursor);
  return {
    iso: f.iso,
    ownerLockHash: f.ownerIdx === NONE ? null : owners[f.ownerIdx] ?? null,
    nation: f.nationIdx === NONE ? "Unclaimed" : nations[f.nationIdx] ?? "Unclaimed",
    price: f.price,
  };
}
