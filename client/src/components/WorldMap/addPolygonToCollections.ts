import * as am5map from "@amcharts/amcharts5/map";
import { BASE_PRICE } from "../../game/types";
import type { Nation, Tile } from "../../game/types";
import { getCountryFlag, stringToColor } from "../../game/utils";

export function addPolygonToCollections(polygon: am5map.MapPolygon, polygonMap: Map<string, am5map.MapPolygon>, nations: Record<string, Nation>, tiles: Record<string, Tile>, playableRegionIds: string[]): void {
  const ctx = polygon.dataItem?.dataContext as { id: string; name: string } | undefined;
  if (!ctx) return;
  const { id, name } = ctx;
  playableRegionIds.push(id);
  polygonMap.set(id, polygon);
  if (!nations[name]) nations[name] = { id, color: stringToColor(name), flag: getCountryFlag(id) };
  tiles[id] = { id, name, ownerId: "System", ownerNation: "Unclaimed", color: "#1e293b", price: BASE_PRICE };
}
