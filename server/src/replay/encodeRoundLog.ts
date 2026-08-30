import { RoundEntry } from "./RoundEntry.js";
import { ROUND_LOG_MAGIC, ROUND_LOG_VERSION } from "./roundLogConstants.js";
import { encodeOneRoundEntry } from "./encodeOneRoundEntry.js";

export function encodeRoundLog(seasonId: number, epoch: number, entries: RoundEntry[]): Uint8Array {
  const season = new Uint8Array(2);
  new DataView(season.buffer).setUint16(0, seasonId, true);
  const ep = new Uint8Array(4);
  new DataView(ep.buffer).setUint32(0, epoch, true);
  const count = new Uint8Array(2);
  new DataView(count.buffer).setUint16(0, entries.length, true);
  const out: number[] = [...ROUND_LOG_MAGIC, ROUND_LOG_VERSION, ...season, ...ep, ...count];
  for (const e of entries) out.push(...encodeOneRoundEntry(e));
  return new Uint8Array(out);
}
