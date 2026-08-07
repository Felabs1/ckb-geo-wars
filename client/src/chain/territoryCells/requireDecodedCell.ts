import { ccc } from "@ckb-ccc/connector-react";
import { DecodedTerritoryCell, decodeTerritoryCellData } from "../territoryData";
import { chainDebug } from "../debugLog";
import { readCellData } from "./readCellData";

export function requireDecodedCell(live: ccc.Cell): DecodedTerritoryCell {
  const raw = readCellData(live, "conquerTerritoryOnChain");
  if (!raw) throw new Error("Territory cell has no data");
  const decoded = decodeTerritoryCellData(raw);
  if (decoded) return decoded;
  chainDebug.error("Conquer", "invalid territory cell data", undefined, { dataLen: raw.length, outPoint: live.outPoint });
  throw new Error("Invalid territory cell data");
}
