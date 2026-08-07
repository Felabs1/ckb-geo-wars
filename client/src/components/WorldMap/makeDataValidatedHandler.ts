import * as am5map from "@amcharts/amcharts5/map";
import type { GridInitPayload } from "../../game/types";
import { collectPolygonData } from "./collectPolygonData";

type InitGridFn = (payload: GridInitPayload) => void;

export function makeDataValidatedHandler(polygonSeries: am5map.MapPolygonSeries, polygonMap: Map<string, am5map.MapPolygon>, initGrid: InitGridFn, syncAllTileVisuals: () => void) {
  return () => {
    const { nations, tiles, playableRegionIds } = collectPolygonData(polygonSeries, polygonMap);
    initGrid({ tiles, nations, playableRegionIds });
    syncAllTileVisuals();
  };
}
