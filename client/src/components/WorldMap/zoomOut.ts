import type { MutableRefObject } from "react";
import type * as am5map from "@amcharts/amcharts5/map";

export function zoomOut(mapRef: MutableRefObject<am5map.MapChart | null>): void {
  mapRef.current?.zoomOut();
}
