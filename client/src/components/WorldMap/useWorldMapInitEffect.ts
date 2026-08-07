import { useEffect } from "react";
import * as am5 from "@amcharts/amcharts5";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import type { Nation, Tile, GridInitPayload } from "../../game/types";
import { buildMapChart } from "./buildMapChart";
import { buildPolygonSeries } from "./buildPolygonSeries";
import { buildPointSeries } from "./buildPointSeries";
import { attachBulletTemplate } from "./attachBulletTemplate";
import { makeTileVisualHandler } from "./makeTileVisualHandler";
import { makeDataValidatedHandler } from "./makeDataValidatedHandler";
import { attachPolygonClickHandler } from "./attachPolygonClickHandler";
import type { WorldMapRefs } from "./useMapRefs";

type RegisterTileVisualUpdateFn = (fn: (tile: Tile, nations: Record<string, Nation>) => void) => void;

interface WorldMapInitDeps {
  refs: WorldMapRefs;
  initGrid: (payload: GridInitPayload) => void;
  syncAllTileVisuals: () => void;
  registerTileVisualUpdate: RegisterTileVisualUpdateFn;
  selectTerritory: (id: string) => void;
}

/**
 * Bounded exception (see refactor plan): a single amCharts5 imperative object
 * graph must be built once, in order (root -> chart -> series -> bullets ->
 * handlers), and torn down as one unit on cleanup. Every step is its own
 * <=10-line file; this only sequences them. Runs once — the map should never
 * be rebuilt on prop changes.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useWorldMapInitEffect(deps: WorldMapInitDeps): void {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  useEffect(() => {
    if (!deps.refs.containerRef.current || deps.refs.initializedRef.current) return;
    deps.refs.initializedRef.current = true;

    const root = am5.Root.new(deps.refs.containerRef.current);
    deps.refs.rootRef.current = root;
    root.setThemes([am5themes_Animated.new(root)]);

    const mapChart = buildMapChart(root);
    deps.refs.mapRef.current = mapChart;
    const polygonSeries = buildPolygonSeries(root, mapChart);
    const pointSeries = buildPointSeries(root, mapChart, polygonSeries);
    deps.refs.pointSeriesRef.current = pointSeries;
    attachBulletTemplate(pointSeries);

    deps.registerTileVisualUpdate(makeTileVisualHandler(deps.refs.polygonMapRef.current, deps.refs.pointSeriesRef));
    polygonSeries.events.on("datavalidated", makeDataValidatedHandler(polygonSeries, deps.refs.polygonMapRef.current, deps.initGrid, deps.syncAllTileVisuals));
    attachPolygonClickHandler(polygonSeries, deps.selectTerritory);
    mapChart.appear(1000, 100);

    const polygonMap = deps.refs.polygonMapRef.current;
    return () => {
      root.dispose();
      deps.refs.rootRef.current = null;
      deps.refs.mapRef.current = null;
      deps.refs.pointSeriesRef.current = null;
      polygonMap.clear();
      deps.refs.initializedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- map initializes once
  }, []);
}
