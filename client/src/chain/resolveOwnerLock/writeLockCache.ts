import { LOCK_CACHE_KEY, LockCache } from "./constants";

export function writeLockCache(cache: LockCache): void {
  sessionStorage.setItem(LOCK_CACHE_KEY, JSON.stringify(cache));
}
