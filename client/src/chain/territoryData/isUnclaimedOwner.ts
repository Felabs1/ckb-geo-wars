import { UNCLAIMED_OWNER } from "./constants";

export function isUnclaimedOwner(ownerId: Uint8Array): boolean {
  return ownerId.every((b, i) => b === UNCLAIMED_OWNER[i]);
}
