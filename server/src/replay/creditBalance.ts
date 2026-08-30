import type { LockRef } from "../identity/index.js";
import { lockHashKey } from "../economy/index.js";
import { ReplayState } from "./ReplayState.js";

export function creditBalance(state: ReplayState, lock: LockRef, amount: bigint): void {
  const key = lockHashKey(lock);
  const existing = state.balances.get(key);
  state.balances.set(key, { lock, balance: (existing?.balance ?? 0n) + amount });
}
