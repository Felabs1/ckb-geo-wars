import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import type { Tile } from "../../game/types";
import { hexToAm5Color } from "../../game/utils";

export function updatePolygonFill(polygonMap: Map<string, am5map.MapPolygon>, tile: Tile): void {
  const polygon = polygonMap.get(tile.id);
  if (!polygon) return;
  const color = am5.color(hexToAm5Color(tile.color));
  polygon.setAll({ fill: color, stroke: color, strokeWidth: 1.5 });
}
