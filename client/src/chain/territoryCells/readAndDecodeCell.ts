import { ccc } from "@ckb-ccc/connector-react";
import { DecodedTerritoryCell, decodeTerritoryCellData } from "../territoryData";
import { readCellData } from "./readCellData";
import { logDecodeFailure } from "./logDecodeFailure";
import { ScanStats } from "./ScanStats";

export function readAndDecodeCell(cell: ccc.Cell, stats: ScanStats): DecodedTerritoryCell | null {
  const raw = readCellData(cell, "fetchGeoWarsTerritories");
  if (!raw) { stats.skippedNoData += 1; return null; }
  const decoded = decodeTerritoryCellData(raw);
  if (!decoded) { stats.skippedDecode += 1; logDecodeFailure(cell, raw.length); }
  return decoded;
}
