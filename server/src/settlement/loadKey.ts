import { loadKeyFromFile } from "./loadKeyFromFile.js";

/** Try GEO_SETTLE_KEY, then GEO_SETTLE_KEY_FILE, else null. */
export function loadKey(): string | null {
  const raw = process.env.GEO_SETTLE_KEY?.trim();
  if (raw) return raw.startsWith("0x") ? raw : `0x${raw}`;
  const file = process.env.GEO_SETTLE_KEY_FILE;
  return file ? loadKeyFromFile(file) : null;
}
