import { LOCK_CACHE_KEY, LockCache } from "./constants";

export function readLockCache(): LockCache {
  try {
    const raw = sessionStorage.getItem(LOCK_CACHE_KEY);
    return raw ? (JSON.parse(raw) as LockCache) : {};
  } catch {
    return {};
  }
}
