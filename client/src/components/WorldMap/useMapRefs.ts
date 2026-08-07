import { useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";

export function useMapRefs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<am5.Root | null>(null);
  const mapRef = useRef<am5map.MapChart | null>(null);
  const pointSeriesRef = useRef<am5map.MapPointSeries | null>(null);
  const polygonMapRef = useRef<Map<string, am5map.MapPolygon>>(new Map());
  const initializedRef = useRef(false);
  return { containerRef, rootRef, mapRef, pointSeriesRef, polygonMapRef, initializedRef };
}

export type WorldMapRefs = ReturnType<typeof useMapRefs>;
