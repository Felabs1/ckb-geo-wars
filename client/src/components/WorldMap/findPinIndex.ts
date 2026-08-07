import * as am5map from "@amcharts/amcharts5/map";

export function findPinIndex(series: am5map.MapPointSeries, tileId: string): number {
  for (let i = 0; i < series.data.length; i++) {
    const item = series.data.getIndex(i) as { id?: string };
    if (item?.id === tileId) return i;
  }
  return -1;
}
