import { ccc } from "@ckb-ccc/core";
import { FoundStateCell } from "./types.js";
import { decodeBoardState } from "./decodeBoardState.js";

export function decodeFoundCell(cell: ccc.Cell): FoundStateCell | null {
  const state = decodeBoardState(ccc.bytesFrom(cell.outputData));
  if (!state) return null;
  return {
    outPoint: cell.outPoint,
    capacity: cell.cellOutput.capacity,
    lock: cell.cellOutput.lock,
    type: cell.cellOutput.type ?? null,
    state,
  };
}
