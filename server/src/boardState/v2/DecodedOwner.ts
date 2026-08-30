import type { LockRef } from "../../identity/index.js";

export interface DecodedOwner {
  lock: LockRef;
  balance: bigint;
}
