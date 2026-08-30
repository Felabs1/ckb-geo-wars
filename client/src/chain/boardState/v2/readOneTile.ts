import { Cursor } from "../Cursor";
import type { LockRef, SettledTile } from "../types";
import { NONE_NATION } from "./constants";
import { tileOwnerLockHash } from "./tileOwnerLockHash";
import { readTileFields } from "./readTileFields";

export function readOneTile(cursor: Cursor, owners: LockRef[], nations: string[]): SettledTile {
  const f = readTileFields(cursor);
  return {
    iso: f.iso,
    ownerLockHash: tileOwnerLockHash(f.ownerIdx, owners),
    nation: f.nationIdx === NONE_NATION ? "Unclaimed" : nations[f.nationIdx] ?? "Unclaimed",
    price: f.price,
  };
}
