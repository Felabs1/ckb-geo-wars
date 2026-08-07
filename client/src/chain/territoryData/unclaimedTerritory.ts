import { DEFAULT_LISTED_PRICE_SHANNONS } from "../config";
import { TerritoryData } from "./types";
import { UNCLAIMED_OWNER } from "./constants";

export function unclaimedTerritory(price: bigint = DEFAULT_LISTED_PRICE_SHANNONS): TerritoryData {
  return { ownerId: UNCLAIMED_OWNER.slice(), nationId: 0, price };
}
