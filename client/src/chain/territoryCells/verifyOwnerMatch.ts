import { ownerIdsEqual, lockHashHexToOwnerId } from "../territoryData";

export function verifyOwnerMatch(decodedOwner: Uint8Array, lockHashHex: string): boolean {
  return ownerIdsEqual(decodedOwner, lockHashHexToOwnerId(lockHashHex));
}
