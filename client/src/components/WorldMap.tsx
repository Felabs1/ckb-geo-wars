import React, { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5geodata_worldLow from "@amcharts/amcharts5-geodata/worldLow";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import { useGame } from "../game/GameContext";
import { BASE_PRICE, Nation, Tile } from "../game/types";
import { getCountryFlag, hexToAm5Color, stringToColor } from "../game/utils";

const WorldMap: React.FC = () => {
  const {
    initGrid,
    selectTerritory,
    registerTileVisualUpdate,
    syncAllTileVisuals,
    toggleSimulation,
    isSimulating,
  } = useGame();

  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<am5.Root | null>(null);
  const mapRef = useRef<am5map.MapChart | null>(null);
  const pointSeriesRef = useRef<am5map.MapPointSeries | null>(null);
  const polygonMapRef = useRef<Map<string, am5map.MapPolygon>>(new Map());
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;

    const root = am5.Root.new(containerRef.current);
    rootRef.current = root;
    root.setThemes([am5themes_Animated.new(root)]);

    const mapChart = root.container.children.push(
      am5map.MapChart.new(root, {
        panX: "translateX",
        panY: "translateY",
        projection: am5map.geoMercator(),
        // Default 0.4 clamps vertical pan hard when zoomed — especially northward
        maxPanOut: 1.2,
        wheelY: "zoom",
        wheelX: "none",
        pinchZoom: true,
        zoomStep: 1.6,
        minZoomLevel: 1,
        maxZoomLevel: 20,
        homeGeoPoint: { longitude: 0, latitude: 20 },
      })
    );
    mapRef.current = mapChart;

    const polygonSeries = mapChart.series.push(
      am5map.MapPolygonSeries.new(root, {
        geoJSON: am5geodata_worldLow,
        exclude: ["AQ"],
      })
    );

    polygonSeries.mapPolygons.template.setAll({
      tooltipText: "{name}",
      interactive: true,
      fill: am5.color(0x1e293b),
      stroke: am5.color(0x0f172a),
      strokeWidth: 1,
    });

    polygonSeries.mapPolygons.template.states.create("hover", {
      stroke: am5.color(0xcbd5e1),
      strokeWidth: 2,
    });

    const pointSeries = mapChart.series.push(
      am5map.MapPointSeries.new(root, {
        polygonIdField: "id",
        polygonSeries,
      })
    );
    pointSeriesRef.current = pointSeries;

    pointSeries.bullets.push((bulletRoot, _series, dataItem) => {
      const container = am5.Container.new(bulletRoot, {
        centerX: am5.p50,
        centerY: am5.p50,
        interactive: false,
      });

      const ctx = dataItem.dataContext as {
        borderColor: number;
        flag: string;
      };

      container.children.push(
        am5.Circle.new(bulletRoot, {
          radius: 12,
          fill: am5.color(0x0f172a),
          strokeWidth: 2,
          stroke: am5.color(ctx.borderColor),
        })
      );

      container.children.push(
        am5.Label.new(bulletRoot, {
          text: ctx.flag,
          centerX: am5.p50,
          centerY: am5.p50,
          fontSize: 14,
        })
      );

      return am5.Bullet.new(bulletRoot, { sprite: container });
    });

    registerTileVisualUpdate((tile, nations) => {
      const polygon = polygonMapRef.current.get(tile.id);
      if (polygon) {
        const color = am5.color(hexToAm5Color(tile.color));
        polygon.setAll({
          fill: color,
          stroke: color,
          strokeWidth: 1.5,
        });
      }

      const series = pointSeriesRef.current;
      if (!series) return;

      let existingIndex = -1;
      for (let i = 0; i < series.data.length; i++) {
        const item = series.data.getIndex(i) as { id?: string };
        if (item?.id === tile.id) {
          existingIndex = i;
          break;
        }
      }

      // Registered-but-unclaimed chain tiles stay dark with no pin.
      if (tile.ownerNation === "Unclaimed") {
        if (existingIndex > -1) {
          series.data.removeIndex(existingIndex);
        }
        return;
      }

      const ownerNation = nations[tile.ownerNation];
      const borderColor = hexToAm5Color(tile.color);
      const flag = ownerNation?.flag ?? getCountryFlag(ownerNation?.id ?? tile.id);

      if (existingIndex > -1) {
        series.data.removeIndex(existingIndex);
      }

      series.data.push({ id: tile.id, flag, borderColor });
    });

    polygonSeries.events.on("datavalidated", () => {
      const nations: Record<string, Nation> = {};
      const tiles: Record<string, Tile> = {};
      const playableRegionIds: string[] = [];

      polygonSeries.mapPolygons.each((polygon) => {
        const ctx = polygon.dataItem?.dataContext as {
          id: string;
          name: string;
        };
        if (!ctx) return;

        const { id, name } = ctx;
        playableRegionIds.push(id);
        polygonMapRef.current.set(id, polygon);

        if (!nations[name]) {
          nations[name] = {
            id,
            color: stringToColor(name),
            flag: getCountryFlag(id),
          };
        }

        tiles[id] = {
          id,
          name,
          ownerId: "System",
          ownerNation: "Unclaimed",
          color: "#1e293b",
          price: BASE_PRICE,
        };
      });

      initGrid({ tiles, nations, playableRegionIds });
      syncAllTileVisuals();
    });

    polygonSeries.mapPolygons.template.events.on("click", (ev) => {
      const ctx = ev.target.dataItem?.dataContext as { id: string };
      if (ctx?.id) selectTerritory(ctx.id);
    });

    mapChart.appear(1000, 100);

    const polygonMap = polygonMapRef.current;

    return () => {
      root.dispose();
      rootRef.current = null;
      mapRef.current = null;
      pointSeriesRef.current = null;
      polygonMap.clear();
      initializedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- map initializes once
  }, []);

  const handleZoomIn = () => {
    mapRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut();
  };

  return (
    <div className="lg:col-span-8 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black rounded-xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col relative h-full">
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={handleZoomIn}
          className="w-10 h-10 bg-slate-900/80 hover:bg-slate-700 border border-slate-600 rounded text-white font-bold backdrop-blur shadow-lg transition"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="w-10 h-10 bg-slate-900/80 hover:bg-slate-700 border border-slate-600 rounded text-white font-bold backdrop-blur shadow-lg transition"
        >
          −
        </button>
      </div>

      <div className="absolute top-4 right-4 z-10">
        <button
          type="button"
          onClick={toggleSimulation}
          className={`${
            isSimulating
              ? "bg-red-600 hover:bg-red-500 border-red-400"
              : "bg-amber-600 hover:bg-amber-500 border-amber-400 animate-pulse"
          } border text-white px-4 py-2 rounded font-bold shadow-[0_0_15px_rgba(217,119,6,0.5)] transition text-sm flex items-center gap-2`}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          {isSimulating
            ? "DISABLE TESTNET MODE"
            : "ENGAGE TESTNET (L1)"}
        </button>
      </div>

      <div
        ref={containerRef}
        id="map-container"
        className="w-full h-full absolute inset-0 outline-none cursor-grab active:cursor-grabbing"
      />
    </div>
  );
};

export default WorldMap;
