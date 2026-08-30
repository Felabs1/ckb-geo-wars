import type { LockRef } from "../identity/index.js";

export interface EligibleOwner {
  lock: LockRef;
  empire: bigint;
}
