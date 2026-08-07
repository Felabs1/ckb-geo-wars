import React from "react";

const EmpireCard: React.FC<{ ownerNation: string; ownerColor: string }> = ({ ownerNation, ownerColor }) => (
  <div className="bg-slate-900 p-2 rounded border border-slate-700"><span className="text-[9px] text-slate-500 uppercase block">Empire</span><span className="font-bold truncate block text-sm" style={{ color: ownerColor }}>{ownerNation}</span></div>
);

export default EmpireCard;
