import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";

export function buildPointSeries(root: am5.Root, mapChart: am5map.MapChart, polygonSeries: am5map.MapPolygonSeries): am5map.MapPointSeries {
  return mapChart.series.push(am5map.MapPointSeries.new(root, { polygonIdField: "id", polygonSeries }));
}
