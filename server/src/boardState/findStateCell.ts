import { ccc } from "@ckb-ccc/core";
import { FoundStateCell } from "./types.js";
import { getStateLock } from "./getStateLock.js";
import { decodeFoundCell } from "./decodeFoundCell.js";
import { pickNewerFoundState } from "./pickNewerFoundState.js";

/** Find the current settled-state cell (newest valid one), if any. */
export async function findStateCell(client: ccc.Client): Promise<FoundStateCell | null> {
  const lock = await getStateLock(client);
  let best: FoundStateCell | null = null;
  for await (const cell of client.findCells({ script: lock, scriptType: "lock", scriptSearchMode: "exact", withData: true })) {
    best = pickNewerFoundState(best, decodeFoundCell(cell));
  }
  return best;
}
