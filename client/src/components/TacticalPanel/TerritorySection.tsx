import React from "react";
import type { Tile } from "../../game/types";
import TerritoryEmptyState from "./TerritoryEmptyState";
import TerritoryDetails from "./TerritoryDetails";

export interface TerritorySectionProps {
  tile: Tile | null;
  hasPledged: boolean;
  ownerColor: string;
  listedDisplay: string;
  costDisplay: string;
  isDiscounted: boolean;
  isOnChain: boolean;
}

const TerritorySection: React.FC<TerritorySectionProps> = (p) => (
  <div className="border-t border-slate-700 pt-3 font-mono text-sm">
    <div className="text-[10px] text-slate-400 uppercase tracking-wide font-bold mb-2">Step 2 · Territory</div>
    {!p.tile ? <TerritoryEmptyState hasPledged={p.hasPledged} /> : <TerritoryDetails tile={p.tile} ownerColor={p.ownerColor} listedDisplay={p.listedDisplay} costDisplay={p.costDisplay} isDiscounted={p.isDiscounted} isOnChain={p.isOnChain} />}
  </div>
);

export default TerritorySection;
