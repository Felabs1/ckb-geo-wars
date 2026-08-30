import type { LockRef } from "../identity/index.js";

export interface OwnerShare {
  lock: LockRef;
  amount: bigint;
}
