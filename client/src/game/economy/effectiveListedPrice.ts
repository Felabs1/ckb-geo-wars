import { LATE_SEASON_UNCLAIMED_DISCOUNT } from "./constants";

export function effectiveListedPrice(
  tile: { price: number; ownerNation: string },
  seasonProgress: number
): number {
  if (tile.ownerNation !== "Unclaimed") return tile.price;
  if (seasonProgress >= 0.5) return tile.price * LATE_SEASON_UNCLAIMED_DISCOUNT;
  return tile.price;
}
