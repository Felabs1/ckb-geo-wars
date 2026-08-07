import React from "react";
import type { Tile } from "../../game/types";
import TerritoryRegionRow from "./TerritoryRegionRow";
import TerritoryStatsGrid from "./TerritoryStatsGrid";

interface TerritoryDetailsProps {
  tile: Tile;
  ownerColor: string;
  listedDisplay: string;
  costDisplay: string;
  isDiscounted: boolean;
  isOnChain: boolean;
}

const TerritoryDetails: React.FC<TerritoryDetailsProps> = (p) => (
  <div className="space-y-2">
    <TerritoryRegionRow name={p.tile.name} />
    <TerritoryStatsGrid tile={p.tile} ownerColor={p.ownerColor} listedDisplay={p.listedDisplay} costDisplay={p.costDisplay} isDiscounted={p.isDiscounted} isOnChain={p.isOnChain} />
  </div>
);

export default TerritoryDetails;
