import * as am5map from "@amcharts/amcharts5/map";

export function attachPolygonClickHandler(polygonSeries: am5map.MapPolygonSeries, selectTerritory: (id: string) => void): void {
  polygonSeries.mapPolygons.template.events.on("click", (ev) => {
    const ctx = ev.target.dataItem?.dataContext as { id: string };
    if (ctx?.id) selectTerritory(ctx.id);
  });
}
