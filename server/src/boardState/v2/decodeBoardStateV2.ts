import { createCursor } from "../Cursor.js";
import type { BoardState } from "../types.js";
import { readHeader } from "./readHeader.js";
import { readLockCodes } from "./readLockCodes.js";
import { readProtocolLock } from "./readProtocolLock.js";
import { readOwners } from "./readOwners.js";
import { readNations } from "../readNations.js";
import { readTiles } from "./readTiles.js";
import { bytesToHex } from "../bytesToHex.js";

/**
 * Bounded exception (see refactor plan): mirrors encodeBoardStateV2's fixed
 * section order — header -> lock codes -> protocol lock -> owners ->
 * nations -> tiles — reading each off one shared cursor. Splitting this
 * further would obscure the byte layout, not clarify it.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function decodeBoardStateV2(bytes: Uint8Array): BoardState {
  const cursor = createCursor(bytes, 0);
  const header = readHeader(cursor);
  const lockCodes = readLockCodes(cursor);
  const protocolLock = readProtocolLock(cursor, lockCodes);
  const decodedOwners = readOwners(cursor, lockCodes);
  const owners = decodedOwners.map((o) => o.lock);
  const nations = readNations(cursor);
  const tiles = readTiles(cursor, owners, nations);
  if (cursor.pos !== bytes.length) throw new Error("board state v2: trailing bytes");
  return {
    ts: header.ts,
    seasonId: header.seasonId,
    epoch: header.epoch,
    flags: header.flags,
    accruedProtocol: header.accruedProtocol,
    roundRoot: bytesToHex(header.roundRoot),
    conquestCount: header.conquestCount,
    protocolLock,
    tiles,
    ledger: decodedOwners.map((o) => ({ lock: o.lock, balance: o.balance })),
  };
}
