export function bytesToHex(b: Uint8Array): string {
  return `0x${Array.from(b)
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")}`;
}
