import { Cursor } from "../Cursor.js";
import { HeaderFields } from "./HeaderFields.js";
import { HEADER_LEN } from "./constants.js";
import { readU16LE } from "./readU16LE.js";
import { readU32LE } from "./readU32LE.js";
import { readU64LE } from "./readU64LE.js";

/**
 * Bounded exception (see refactor plan): a manual binary-format decoder whose
 * steps share a single mutable byte cursor threaded field-by-field, same
 * category as decodeBoardState.ts — splitting further would obscure the
 * fixed byte layout, not clarify it.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function readHeader(cursor: Cursor): HeaderFields {
  cursor.pos = 5; // skip magic(4) + version(1); the caller already checked both
  const flags = cursor.bytes[cursor.pos++];
  const seasonId = readU16LE(cursor);
  const ts = Number(readU64LE(cursor));
  const epoch = readU32LE(cursor);
  const conquestCount = readU32LE(cursor);
  const accruedProtocol = readU64LE(cursor);
  const accruedOwners = readU64LE(cursor);
  const roundRoot = cursor.bytes.slice(cursor.pos, cursor.pos + 32);
  cursor.pos += 32;
  if (cursor.pos !== HEADER_LEN) throw new Error("board state v2: header length mismatch");
  return { flags, seasonId, ts, epoch, conquestCount, accruedProtocol, accruedOwners, roundRoot };
}
