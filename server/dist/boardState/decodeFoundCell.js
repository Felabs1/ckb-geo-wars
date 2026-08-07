import { ccc } from "@ckb-ccc/core";
import { decodeBoardState } from "./decodeBoardState.js";
export function decodeFoundCell(cell) {
    const state = decodeBoardState(ccc.bytesFrom(cell.outputData));
    if (!state)
        return null;
    return { outPoint: cell.outPoint, capacity: cell.cellOutput.capacity, state };
}
