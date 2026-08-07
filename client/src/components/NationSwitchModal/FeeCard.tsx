import React from "react";

const FeeCard: React.FC<{ fee: number }> = ({ fee }) => (
  <div className="flex justify-between items-center mb-4 p-3 bg-slate-800 rounded border border-emerald-500/30">
    <span className="text-[10px] uppercase text-slate-400">Switch fee</span>
    <span className="text-emerald-400 font-bold text-lg">${fee.toFixed(3)}</span>
  </div>
);

export default FeeCard;
