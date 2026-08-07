import React from "react";
import PledgeSection, { type PledgeSectionProps } from "./PledgeSection";
import TerritorySection, { type TerritorySectionProps } from "./TerritorySection";

interface TacticalPanelBodyProps {
  pledgeProps: PledgeSectionProps;
  territoryProps: TerritorySectionProps;
}

const TacticalPanelBody: React.FC<TacticalPanelBodyProps> = ({ pledgeProps, territoryProps }) => (
  <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-4 pb-2">
    <h3 className="text-xs uppercase text-slate-400 font-bold mb-3 tracking-wider">Tactical Command</h3>
    <PledgeSection {...pledgeProps} />
    <TerritorySection {...territoryProps} />
  </div>
);

export default TacticalPanelBody;
