import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";

export function logDecodeFailure(cell: ccc.Cell, dataLen: number): void {
  chainDebug.warn("Fetch", "skip cell — decode failed", { txHash: cell.outPoint.txHash, index: Number(cell.outPoint.index), dataLen });
}
