import { ccc } from "@ckb-ccc/connector-react";
import { warnSkipCell } from "./warnSkipCell";

export function readCellData(cell: ccc.Cell, context: string): Uint8Array | null {
  if (cell.outputData == null) return warnSkipCell(cell, `skip cell — outputData is null (${context})`);
  try {
    return ccc.bytesFrom(cell.outputData);
  } catch (err) {
    return warnSkipCell(cell, `skip cell — bytesFrom failed (${context})`, { err });
  }
}
