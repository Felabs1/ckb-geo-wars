import { ccc } from "@ckb-ccc/connector-react";
import { SettledBoard } from "./types";
import { LEGACY_STATE_LOCK_ARGS } from "./constants";
import { decodeSettledBoard } from "./decodeSettledBoard";
import { pickNewerBoard } from "./pickNewerBoard";

/** Find a board settled before the lock migration (AlwaysSuccess + fixed args).
 *  Kept so an old board still renders until the next settlement moves it. */
export async function findLegacySettledBoard(client: ccc.Client): Promise<SettledBoard | null> {
  const lock = await ccc.Script.fromKnownScript(client, ccc.KnownScript.AlwaysSuccess, LEGACY_STATE_LOCK_ARGS);
  let best: SettledBoard | null = null;
  for await (const cell of client.findCells({ script: lock, scriptType: "lock", scriptSearchMode: "exact", withData: true })) {
    best = pickNewerBoard(best, decodeSettledBoard(ccc.bytesFrom(cell.outputData)));
  }
  return best;
}
