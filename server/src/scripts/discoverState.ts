/**
 * One-shot: find the settled state cell by the settler's lock (the forgeable
 * discovery path — see boardState/allowUnpinnedDiscovery.ts) and print the
 * Type ID args to pin, so normal operation never has to take that path.
 *
 * Run once after the first settlement: `npm run discover-state`
 * (needs GEO_SETTLE_KEY / GEO_SETTLE_KEY_FILE set, same as the server itself).
 */
import { client } from "../ckb/index.js";
import { getStateLock, getLegacyStateLock, findStateCellByLock } from "../boardState/index.js";

async function main(): Promise<void> {
  const c = client();
  const lock = await getStateLock(c);
  if (!lock) {
    console.error("Could not derive the settler lock — set GEO_SETTLE_KEY or GEO_SETTLE_KEY_FILE.");
    process.exitCode = 1;
    return;
  }

  const found = await findStateCellByLock(c, lock);
  if (found?.type) {
    console.log(`GEO_STATE_TYPE_ARGS=${found.type.args}`);
    console.log(`REACT_APP_GEO_STATE_TYPE_ARGS=${found.type.args}`);
    return;
  }

  const legacy = await findStateCellByLock(c, await getLegacyStateLock(c));
  if (legacy) {
    console.log("Found only a pre-migration (legacy AlwaysSuccess) cell — settle once more to migrate it onto the settler's lock + Type ID, then re-run this.");
    return;
  }

  console.log("No settled state cell found yet — nothing to pin.");
}

main().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});
