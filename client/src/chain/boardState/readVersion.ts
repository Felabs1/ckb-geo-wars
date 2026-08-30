import { MAGIC } from "./constants";

/** The version byte, or null if the magic doesn't match / bytes too short —
 *  version-agnostic, so decodeSettledBoard can dispatch on it before
 *  committing to either codec. */
export function readVersion(bytes: Uint8Array): number | null {
  if (bytes.length < 5) return null;
  for (let i = 0; i < 4; i++) if (bytes[i] !== MAGIC[i]) return null;
  return bytes[4];
}
