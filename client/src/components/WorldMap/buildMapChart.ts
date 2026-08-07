import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";

export function buildMapChart(root: am5.Root): am5map.MapChart {
  return root.container.children.push(am5map.MapChart.new(root, {
    panX: "translateX", panY: "translateY", projection: am5map.geoMercator(), maxPanOut: 1.2,
    wheelY: "zoom", wheelX: "none", pinchZoom: true, zoomStep: 1.6, minZoomLevel: 1, maxZoomLevel: 20,
    homeGeoPoint: { longitude: 0, latitude: 20 },
  }));
}
