import type { Tile, Nation } from "../../../types";
import { stringToColor } from "../../../utils";

export function buildLocallyConqueredTile(tile: Tile, homeNation: string, userLockHash: string, listedPriceShannons: bigint, myNationColor: string, nations: Record<string, Nation>): Tile {
  const color = myNationColor || nations[homeNation]?.color || stringToColor(homeNation);
  return {
    ...tile, ownerId: "You", ownerNation: homeNation, color,
    price: Number(listedPriceShannons) / 100_000_000,
    chain: { ...tile.chain!, listedPriceShannons, ownerLockHash: userLockHash },
  };
}
