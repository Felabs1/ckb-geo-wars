import { ccc } from "@ckb-ccc/connector-react";
import { decodeTerritoryCellData, DecodedTerritoryCell } from "../territoryData";
import { readCellData } from "./readCellData";

export function decodeCachedCell(live: ccc.Cell): DecodedTerritoryCell | null {
  const raw = readCellData(live, "resolveLiveTerritoryForConquest/cached");
  return raw ? decodeTerritoryCellData(raw) : null;
}
