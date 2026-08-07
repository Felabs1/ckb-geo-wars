import * as am5map from "@amcharts/amcharts5/map";
import type { Nation, Tile } from "../../game/types";
import { getCountryFlag, hexToAm5Color } from "../../game/utils";
import { findPinIndex } from "./findPinIndex";

export function upsertPin(series: am5map.MapPointSeries, tile: Tile, nations: Record<string, Nation>): void {
  const existingIndex = findPinIndex(series, tile.id);
  if (tile.ownerNation === "Unclaimed") { if (existingIndex > -1) series.data.removeIndex(existingIndex); return; }
  const ownerNation = nations[tile.ownerNation];
  const borderColor = hexToAm5Color(tile.color);
  const flag = ownerNation?.flag ?? getCountryFlag(ownerNation?.id ?? tile.id);
  if (existingIndex > -1) series.data.removeIndex(existingIndex);
  series.data.push({ id: tile.id, flag, borderColor });
}
