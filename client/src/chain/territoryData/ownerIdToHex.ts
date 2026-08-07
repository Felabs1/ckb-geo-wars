export function ownerIdToHex(ownerId: Uint8Array): string {
  return `0x${Array.from(ownerId)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")}`;
}
