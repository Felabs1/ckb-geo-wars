import { SettledTile } from "./types";
import { checkMagicAndVersion } from "./checkMagicAndVersion";
import { createCursor } from "./Cursor";
import { readNations } from "./readNations";
import { readOwners } from "./readOwners";
import { readTiles } from "./readTiles";

/**
 * Bounded exception (see refactor plan): a manual binary-format decoder whose
 * steps share a single mutable byte cursor threaded field-by-field. Each field
 * read is its own file, but the orchestration below stays as one function
 * rather than being forced under 10 lines — splitting the sequential cursor
 * advances further would obscure the byte layout, not clarify it.
 *
 * READ ONLY — v1's tile shape already matches SettledTile exactly (owner was
 * always just a hash), so decoding it needs no upconversion step; it's just
 * missing a ledger, which the dispatcher supplies as empty.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function decodeSettledBoardV1(bytes: Uint8Array): { ts: number; tiles: SettledTile[] } | null {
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
