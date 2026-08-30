import { ccc } from "@ckb-ccc/connector-react";
import { createCursor } from "../Cursor";
import type { SettledBoard } from "../types";
import { readHeader } from "./readHeader";
import { readLockCodes } from "./readLockCodes";
import { readProtocolLock } from "./readProtocolLock";
import { readOwners } from "./readOwners";
import { readNations } from "../readNations";
import { readTiles } from "./readTiles";

/**
 * Bounded exception (see refactor plan): mirrors server's encodeBoardStateV2
 * section order — header -> lock codes -> protocol lock -> owners ->
 * nations -> tiles — reading each off one shared cursor. Splitting this
 * further would obscure the byte layout, not clarify it.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function decodeBoardStateV2(bytes: Uint8Array): SettledBoard {
  const cursor = createCursor(bytes, 0);
  const header = readHeader(cursor);
  const lockCodes = readLockCodes(cursor);
  readProtocolLock(cursor, lockCodes); // advances the cursor; not surfaced client-side yet
  const decodedOwners = readOwners(cursor, lockCodes);
  const owners = decodedOwners.map((o) => o.lock);
  const nations = readNations(cursor);
  const tiles = readTiles(cursor, owners, nations);
  if (cursor.pos !== bytes.length) throw new Error("board state v2: trailing bytes");
  const ledger = decodedOwners.map((o) => ({ lockHash: ccc.Script.from(o.lock).hash(), balance: o.balance }));
  return { ts: header.ts, tiles, ledger };
}
