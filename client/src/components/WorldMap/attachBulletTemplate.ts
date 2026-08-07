import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import { buildBulletContainer } from "./buildBulletContainer";

export function attachBulletTemplate(pointSeries: am5map.MapPointSeries): void {
  pointSeries.bullets.push((bulletRoot, _series, dataItem) => {
    const ctx = dataItem.dataContext as { borderColor: number; flag: string };
    const container = buildBulletContainer(bulletRoot, ctx);
    return am5.Bullet.new(bulletRoot, { sprite: container });
  });
}
