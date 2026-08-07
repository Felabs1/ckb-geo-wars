import type { Dispatch, SetStateAction } from "react";
import { fikey, type FikeySession } from "../../fikey/session";

/** Resume a live session that survived a reload (keyless). Silently no-ops if none. */
export async function resumeSession(setSession: Dispatch<SetStateAction<FikeySession | null>>): Promise<void> {
  try {
    const s = await fikey.getSession();
    if (s.active) setSession(s);
  } catch {
    // no session to resume
  }
}
