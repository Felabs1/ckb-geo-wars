import * as am5 from "@amcharts/amcharts5";

export function buildBulletContainer(bulletRoot: am5.Root, ctx: { borderColor: number; flag: string }): am5.Container {
  const container = am5.Container.new(bulletRoot, { centerX: am5.p50, centerY: am5.p50, interactive: false });
  container.children.push(am5.Circle.new(bulletRoot, { radius: 12, fill: am5.color(0x0f172a), strokeWidth: 2, stroke: am5.color(ctx.borderColor) }));
  container.children.push(am5.Label.new(bulletRoot, { text: ctx.flag, centerX: am5.p50, centerY: am5.p50, fontSize: 14 }));
  return container;
}
