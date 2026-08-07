import type { MutableRefObject } from "react";
import * as am5map from "@amcharts/amcharts5/map";
import type { Nation, Tile } from "../../game/types";
import { updatePolygonFill } from "./updatePolygonFill";
import { upsertPin } from "./upsertPin";

export function makeTileVisualHandler(polygonMap: Map<string, am5map.MapPolygon>, pointSeriesRef: MutableRefObject<am5map.MapPointSeries | null>) {
  return (tile: Tile, nations: Record<string, Nation>) => {
    updatePolygonFill(polygonMap, tile);
    if (pointSeriesRef.current) upsertPin(pointSeriesRef.current, tile, nations);
  };
}
