import { STATE_MAGIC } from "./constants.js";

/** The version byte, or null if the magic doesn't match / bytes too short —
 *  version-agnostic, so decodeBoardState can dispatch on it before
 *  committing to either codec. */
export function readVersion(bytes: Uint8Array): number | null {
  if (bytes.length < 5) return null;
  for (let i = 0; i < 4; i++) if (bytes[i] !== STATE_MAGIC[i]) return null;
  return bytes[4];
}
