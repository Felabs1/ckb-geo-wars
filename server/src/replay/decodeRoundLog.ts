import { createCursor } from "../boardState/Cursor.js";
import { DecodedRoundLog } from "./DecodedRoundLog.js";
import { ROUND_LOG_MAGIC, ROUND_LOG_VERSION } from "./roundLogConstants.js";
import { decodeOneRoundEntry } from "./decodeOneRoundEntry.js";

export function decodeRoundLog(bytes: Uint8Array): DecodedRoundLog | null {
  try {
    if (bytes.length < 11) return null;
    for (let i = 0; i < 4; i++) if (bytes[i] !== ROUND_LOG_MAGIC[i]) return null;
    if (bytes[4] !== ROUND_LOG_VERSION) return null;

    const cursor = createCursor(bytes, 5);
    const seasonId = cursor.view.getUint16(cursor.pos, true);
    cursor.pos += 2;
    const epoch = cursor.view.getUint32(cursor.pos, true);
    cursor.pos += 4;
    const count = cursor.view.getUint16(cursor.pos, true);
    cursor.pos += 2;

    const entries = [];
    for (let i = 0; i < count; i++) entries.push(decodeOneRoundEntry(cursor));
    if (cursor.pos !== bytes.length) throw new Error("round log: trailing bytes");
    return { seasonId, epoch, entries };
  } catch {
    return null;
  }
}
