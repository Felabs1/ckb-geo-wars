import { ccc } from "@ckb-ccc/core";
import { FoundStateCell } from "./types.js";
import { getStateTypeScript } from "./getStateTypeScript.js";
import { decodeFoundCell } from "./decodeFoundCell.js";
import { pickNewerFoundState } from "./pickNewerFoundState.js";

/** Find the state cell by its Type ID args. At most one cell can ever match, so
 *  this is the only lookup that cannot be fooled by a planted decoy. */
export async function findStateCellByType(client: ccc.Client, typeArgs: string): Promise<FoundStateCell | null> {
  const type = await getStateTypeScript(client, typeArgs);
  let best: FoundStateCell | null = null;
  for await (const cell of client.findCells({ script: type, scriptType: "type", scriptSearchMode: "exact", withData: true })) {
    best = pickNewerFoundState(best, decodeFoundCell(cell));
  }
  return best;
}
