import { STATE_MAGIC, STATE_VERSION_V2 } from "./constants.js";
import { HeaderFields } from "./HeaderFields.js";
import { u16le } from "./u16le.js";
import { u32le } from "./u32le.js";
import { u64le } from "./u64le.js";

/** The fixed 72-byte header — see boardState/index.ts for the field layout. */
export function encodeHeader(h: HeaderFields): number[] {
  return [
    ...STATE_MAGIC, STATE_VERSION_V2, h.flags,
    ...u16le(h.seasonId), ...u64le(BigInt(h.ts)), ...u32le(h.epoch), ...u32le(h.conquestCount),
    ...u64le(h.accruedProtocol), ...u64le(h.accruedOwners), ...h.roundRoot,
  ];
}
