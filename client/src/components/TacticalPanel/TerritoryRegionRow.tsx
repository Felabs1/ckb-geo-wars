import React from "react";

const TerritoryRegionRow: React.FC<{ name: string }> = ({ name }) => (
  <div className="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-700"><span className="text-slate-500 text-[10px] uppercase">Region</span><span className="text-white font-bold truncate ml-2">{name}</span></div>
);

export default TerritoryRegionRow;
