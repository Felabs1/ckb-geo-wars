export function validateOwnerId(ownerId: Uint8Array): void {
  if (!ownerId || ownerId.length !== 32) {
    throw new Error(`ownerId must be 32 bytes (got ${ownerId?.length ?? "null"})`);
  }
}
