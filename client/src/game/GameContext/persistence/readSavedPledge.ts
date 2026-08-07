import { PLEDGE_STORAGE_KEY } from "./constants";
import { SavedPledge } from "./SavedPledge";

export function readSavedPledge(): SavedPledge | null {
  try {
    const raw = sessionStorage.getItem(PLEDGE_STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as SavedPledge;
    return saved.myNation ? saved : null;
  } catch {
    return null;
  }
}
