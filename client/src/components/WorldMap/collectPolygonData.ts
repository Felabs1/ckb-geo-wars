import * as am5map from "@amcharts/amcharts5/map";
import type { Nation, Tile } from "../../game/types";
import { addPolygonToCollections } from "./addPolygonToCollections";

export function collectPolygonData(polygonSeries: am5map.MapPolygonSeries, polygonMap: Map<string, am5map.MapPolygon>) {
  const nations: Record<string, Nation> = {};
  const tiles: Record<string, Tile> = {};
  const playableRegionIds: string[] = [];
  polygonSeries.mapPolygons.each((polygon) => addPolygonToCollections(polygon, polygonMap, nations, tiles, playableRegionIds));
  return { nations, tiles, playableRegionIds };
}
