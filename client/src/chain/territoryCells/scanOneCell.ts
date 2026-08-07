import { ccc } from "@ckb-ccc/connector-react";
import { ChainTerritorySnapshot } from "./types";
import { ScanStats } from "./ScanStats";
import { readAndDecodeCell } from "./readAndDecodeCell";
import { extractCellIso } from "./extractCellIso";
import { toChainSnapshot } from "./toChainSnapshot";
import { dedupeSnapshot } from "./dedupeSnapshot";

export function scanOneCell(cell: ccc.Cell, byIso: Map<string, ChainTerritorySnapshot>, stats: ScanStats): void {
  stats.scanned += 1;
  const decoded = readAndDecodeCell(cell, stats);
  if (!decoded) return;
  const iso = extractCellIso(decoded, stats);
  if (!iso) return;
  dedupeSnapshot(byIso, iso, toChainSnapshot(iso, { txHash: cell.outPoint.txHash, index: Number(cell.outPoint.index) }, decoded));
}
