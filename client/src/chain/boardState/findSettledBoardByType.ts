import { ccc } from "@ckb-ccc/connector-react";
import { SettledBoard } from "./types";
import { decodeSettledBoard } from "./decodeSettledBoard";
import { pickNewerBoard } from "./pickNewerBoard";

/** Find the board by Type ID args — at most one cell can ever match, so this
 *  lookup cannot be fooled by a decoy cell carrying a newer timestamp. */
export async function findSettledBoardByType(client: ccc.Client, typeArgs: string): Promise<SettledBoard | null> {
  const type = await ccc.Script.fromKnownScript(client, ccc.KnownScript.TypeId, typeArgs);
  let best: SettledBoard | null = null;
  for await (const cell of client.findCells({ script: type, scriptType: "type", scriptSearchMode: "exact", withData: true })) {
    best = pickNewerBoard(best, decodeSettledBoard(ccc.bytesFrom(cell.outputData)));
  }
  return best;
}
