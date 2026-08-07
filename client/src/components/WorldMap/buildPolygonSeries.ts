import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5geodata_worldLow from "@amcharts/amcharts5-geodata/worldLow";

export function buildPolygonSeries(root: am5.Root, mapChart: am5map.MapChart): am5map.MapPolygonSeries {
  const series = mapChart.series.push(am5map.MapPolygonSeries.new(root, { geoJSON: am5geodata_worldLow, exclude: ["AQ"] }));
  series.mapPolygons.template.setAll({ tooltipText: "{name}", interactive: true, fill: am5.color(0x1e293b), stroke: am5.color(0x0f172a), strokeWidth: 1 });
  series.mapPolygons.template.states.create("hover", { stroke: am5.color(0xcbd5e1), strokeWidth: 2 });
  return series;
}
