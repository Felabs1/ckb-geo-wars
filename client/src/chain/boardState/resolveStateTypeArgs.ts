import { STATE_TYPE_ARGS } from "./constants";
import { fetchStateTypeArgsFromServer } from "./fetchStateTypeArgsFromServer";

/** Memoized so a mount/retry storm does not hit /healthz once per sync. */
let pending: Promise<string | null> | null = null;

/** The Type ID args of the state cell: pinned build config first, then whatever
 *  the game server reports. Null means "fall back to the legacy lock". */
export async function resolveStateTypeArgs(): Promise<string | null> {
  if (STATE_TYPE_ARGS) return STATE_TYPE_ARGS;
  if (!pending) pending = fetchStateTypeArgsFromServer();
  return pending;
}
