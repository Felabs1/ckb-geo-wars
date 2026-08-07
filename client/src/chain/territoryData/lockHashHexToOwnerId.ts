import { hexToBytes } from "./hexToBytes";

export function lockHashHexToOwnerId(lockHashHex: string): Uint8Array {
  const hex = typeof lockHashHex === "string" ? lockHashHex : String(lockHashHex);
  const bytes = hexToBytes(hex);
  if (bytes.length !== 32) {
    throw new Error(`lock hash must be 32 bytes (got ${bytes.length})`);
  }
  return bytes;
}
