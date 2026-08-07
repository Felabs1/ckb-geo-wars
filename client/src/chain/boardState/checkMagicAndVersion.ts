import { MAGIC, VERSION } from "./constants";

export function checkMagicAndVersion(bytes: Uint8Array): boolean {
  if (bytes.length < 13) return false;
  for (let i = 0; i < 4; i++) if (bytes[i] !== MAGIC[i]) return false;
  return bytes[4] === VERSION;
}
