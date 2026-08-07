import React from "react";

const ConquestCostCard: React.FC<{ costDisplay: string }> = ({ costDisplay }) => (
  <div className="bg-slate-900 p-2 rounded border border-slate-700"><span className="text-[9px] text-slate-500 uppercase block">You pay (×1.20)</span><span className="text-emerald-400 font-bold text-sm">{costDisplay}</span></div>
);

export default ConquestCostCard;
