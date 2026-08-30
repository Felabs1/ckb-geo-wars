import { BoardState } from "./types.js";
import { checkMagicAndVersion } from "./checkMagicAndVersion.js";
import { createCursor } from "./Cursor.js";
import { readNations } from "./readNations.js";
import { readOwners } from "./readOwners.js";
import { readTiles } from "./readTiles.js";

/**
 * Bounded exception (see refactor plan): a manual binary-format decoder whose
 * steps share a single mutable byte cursor threaded field-by-field. Each field
 * read is its own file, but the orchestration below stays as one function
 * rather than being forced under 10 lines — splitting the sequential cursor
 * advances further would obscure the byte layout, not clarify it. Must stay in
 * sync with client/src/chain/boardState/decodeSettledBoard.ts.
 */
export function decodeBoardState(bytes: Uint8Array): BoardState | null {
  try {
    if (!checkMagicAndVersion(bytes)) return null;
    const cursor = createCursor(bytes, 5);
    const ts = Number(cursor.view.getBigUint64(cursor.pos, true));
    cursor.pos += 8;
    const nations = readNations(cursor);
    const owners = readOwners(cursor);
    const tiles = readTiles(cursor, nations, owners);
    return { ts, tiles };
  } catch {
    return null;
  }
}
