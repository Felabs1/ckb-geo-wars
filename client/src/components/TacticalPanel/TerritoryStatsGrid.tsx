import React from "react";
import type { Tile } from "../../game/types";
import EmpireCard from "./EmpireCard";
import ListedPriceCard from "./ListedPriceCard";
import ConquestCostCard from "./ConquestCostCard";
import OwnerLockInfo from "./OwnerLockInfo";
import OnChainBadge from "./OnChainBadge";

interface TerritoryStatsGridProps {
  tile: Tile;
  ownerColor: string;
  listedDisplay: string;
  costDisplay: string;
  isDiscounted: boolean;
  isOnChain: boolean;
}

const TerritoryStatsGrid: React.FC<TerritoryStatsGridProps> = ({ tile, ownerColor, listedDisplay, costDisplay, isDiscounted, isOnChain }) => (
  <div className="grid grid-cols-2 gap-2">
    <EmpireCard ownerNation={tile.ownerNation} ownerColor={ownerColor} /><ListedPriceCard listedDisplay={listedDisplay} isDiscounted={isDiscounted} />
    <ConquestCostCard costDisplay={costDisplay} />
    {isOnChain && tile.chain && <OwnerLockInfo ownerLockHash={tile.chain.ownerLockHash} />}
    {isOnChain && <OnChainBadge />}
  </div>
);

export default TerritoryStatsGrid;
