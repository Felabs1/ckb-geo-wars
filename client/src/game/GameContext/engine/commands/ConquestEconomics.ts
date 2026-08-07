import type { Tile } from "../../../types";
import type { ConquestBreakdown } from "../../../economy";

export interface ConquestEconomics {
  gridBefore: Record<string, Tile>;
  gridAfter: Record<string, Tile>;
  hotspotsBefore: string[];
  hotspotsAfter: string[];
  breakdown: ConquestBreakdown;
  updatedTile: Tile;
  oldOwnerId: string;
  victimNation: string;
  listedPrice: number;
}
