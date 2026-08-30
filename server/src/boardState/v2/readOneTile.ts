import { Cursor } from "../Cursor.js";
import type { StateTile } from "../types.js";
import type { LockRef } from "../../identity/index.js";
import { NONE_OWNER, NONE_NATION } from "./constants.js";
import { readU16LE } from "./readU16LE.js";
import { readU64LE } from "./readU64LE.js";

export function readOneTile(cursor: Cursor, owners: LockRef[], nations: string[]): StateTile {
  const iso = new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + 2)).trim().toUpperCase();
  cursor.pos += 2;
  const ownerIdx = readU16LE(cursor);
  const nationIdx = cursor.bytes[cursor.pos++];
  const price = readU64LE(cursor);
  return {
    iso,
    owner: ownerIdx === NONE_OWNER ? null : owners[ownerIdx] ?? null,
    nation: nationIdx === NONE_NATION ? "Unclaimed" : nations[nationIdx] ?? "Unclaimed",
    price,
  };
}
