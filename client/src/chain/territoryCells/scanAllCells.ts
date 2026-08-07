import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { ChainTerritorySnapshot } from "./types";
import { ScanStats } from "./ScanStats";
import { scanOneCell } from "./scanOneCell";

export async function scanAllCells(client: ccc.Client, typeScript: ccc.Script, byIso: Map<string, ChainTerritorySnapshot>, stats: ScanStats): Promise<void> {
  try {
    for await (const cell of client.findCellsByType(typeScript, true)) scanOneCell(cell, byIso, stats);
  } catch (err) {
    chainDebug.error("Fetch", "findCellsByType failed", err, { scanned: stats.scanned });
    throw err;
  }
}
