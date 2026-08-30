import { ccc } from "@ckb-ccc/core";
import { FoundStateCell } from "./types.js";
import { decodeFoundCell } from "./decodeFoundCell.js";
import { pickNewerFoundState } from "./pickNewerFoundState.js";

/** Newest decodable board at a given lock. Used before the Type ID args are
 *  pinned, and to find a pre-migration AlwaysSuccess cell. */
export async function findStateCellByLock(client: ccc.Client, lock: ccc.Script): Promise<FoundStateCell | null> {
  let best: FoundStateCell | null = null;
  for await (const cell of client.findCells({ script: lock, scriptType: "lock", scriptSearchMode: "exact", withData: true })) {
    best = pickNewerFoundState(best, decodeFoundCell(cell));
  }
  return best;
}
