import { V1BoardState } from "./v2/V1BoardState.js";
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
 * advances further would obscure the byte layout, not clarify it.
 *
 * READ ONLY — v1 is decode-only now, kept solely so a pre-migration cell can
 * still be found and upconverted (see v2/upconvertV1.ts). Nothing encodes v1
 * any more.
 */
export function decodeBoardStateV1(bytes: Uint8Array): V1BoardState | null {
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
