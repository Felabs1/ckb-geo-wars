import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";

export function warnSkipCell(cell: ccc.Cell, reason: string, extra?: Record<string, unknown>): null {
  chainDebug.warn("Cells", reason, { txHash: cell.outPoint.txHash, index: Number(cell.outPoint.index), ...extra });
  return null;
}
