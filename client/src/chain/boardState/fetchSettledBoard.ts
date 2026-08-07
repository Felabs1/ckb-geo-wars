import { ccc } from "@ckb-ccc/connector-react";
import { SettledBoard } from "./types";
import { STATE_LOCK_ARGS } from "./constants";
import { decodeSettledBoard } from "./decodeSettledBoard";
import { pickNewerBoard } from "./pickNewerBoard";

/**
 * Fetch the latest settled board from CKB. Returns null when nothing has been
 * settled yet (fresh chain / first game).
 */
export async function fetchSettledBoard(client: ccc.Client): Promise<SettledBoard | null> {
  const lock = await ccc.Script.fromKnownScript(client, ccc.KnownScript.AlwaysSuccess, STATE_LOCK_ARGS);
  let best: SettledBoard | null = null;
  for await (const cell of client.findCells({ script: lock, scriptType: "lock", scriptSearchMode: "exact", withData: true })) {
    best = pickNewerBoard(best, decodeSettledBoard(ccc.bytesFrom(cell.outputData)));
  }
  return best;
}
