import { ISO_SUFFIX_OFFSET } from "./constants";

export function decodeIsoSuffix(bytes: Uint8Array): string {
  if (bytes.length < ISO_SUFFIX_OFFSET + 2) return "";
  return new TextDecoder()
    .decode(bytes.slice(ISO_SUFFIX_OFFSET, ISO_SUFFIX_OFFSET + 2))
    .trim()
    .toUpperCase();
}
