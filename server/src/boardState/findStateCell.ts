import { ccc } from "@ckb-ccc/core";
import { FoundStateCell } from "./types.js";
import { getStateLock } from "./getStateLock.js";
import { getLegacyStateLock } from "./getLegacyStateLock.js";
import { findStateCellByType } from "./findStateCellByType.js";
import { findStateCellByLock } from "./findStateCellByLock.js";
import { getStateTypeArgs, setStateTypeArgs } from "./stateTypeArgs.js";
import { allowUnpinnedDiscovery } from "./allowUnpinnedDiscovery.js";

/**
 * Find the current settled-state cell, most trustworthy source first:
 *
 *   1. by Type ID args — unforgeable, at most one cell can match
 *   2. by the settler's lock — works before the args are pinned; learns and
 *      caches the args from whatever it finds. FORGEABLE (see
 *      allowUnpinnedDiscovery.ts) — refused unless explicitly allowed.
 *   3. by the legacy AlwaysSuccess lock — a board settled before the migration,
 *      which the next settlement will carry into a properly locked cell
 */
export async function findStateCell(client: ccc.Client): Promise<FoundStateCell | null> {
  const typeArgs = getStateTypeArgs();
  if (typeArgs) return findStateCellByType(client, typeArgs);

  if (!allowUnpinnedDiscovery()) {
    console.warn(
      "[boardState] GEO_STATE_TYPE_ARGS is not pinned and GEO_ALLOW_UNPINNED is not set — " +
        "refusing forgeable lock-based discovery. Pin the args or set GEO_ALLOW_UNPINNED=1 " +
        "for a throwaway environment."
    );
    return null;
  }

  const settlerLock = await getStateLock(client);
  if (settlerLock) {
    const found = await findStateCellByLock(client, settlerLock);
    if (found) {
      if (found.type) setStateTypeArgs(found.type.args);
      return found;
    }
  }

  return findStateCellByLock(client, await getLegacyStateLock(client));
}
