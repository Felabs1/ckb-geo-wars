import React from "react";

interface PanelHeaderProps {
  flag: string;
  myNation: string;
  isHotspot: boolean;
}

const PanelHeader: React.FC<PanelHeaderProps> = ({ flag, myNation, isHotspot }) => (
  <h3 className="text-[11px] uppercase text-emerald-400 font-bold mb-1 tracking-wider flex items-center gap-2">
    <span>{flag}</span>
    {myNation} — Citizen Pool
    {isHotspot && <span className="text-[8px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded">HOTSPOT</span>}
  </h3>
);

export default PanelHeader;
