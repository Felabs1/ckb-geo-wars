import type { LockRef } from "../types";

export interface DecodedOwner {
  lock: LockRef;
  balance: bigint;
}
