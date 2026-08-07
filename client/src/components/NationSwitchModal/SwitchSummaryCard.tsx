import React from "react";

interface SwitchSummaryCardProps {
  fromNation: string;
  toNation: string;
  toFlag: string;
  hotspotLabel: string | null;
}

const SwitchSummaryCard: React.FC<SwitchSummaryCardProps> = ({ fromNation, toNation, toFlag, hotspotLabel }) => (
  <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 mb-4 text-sm space-y-2">
    <div className="flex justify-between text-slate-400"><span>Current</span><span className="text-slate-200">{fromNation}</span></div>
    <div className="flex justify-between items-center">
      <span className="text-slate-400">New allegiance</span>
      <span className="text-white font-bold flex items-center gap-2"><span className="text-lg">{toFlag}</span>{toNation}</span>
    </div>
    {hotspotLabel && <div className="text-[10px] text-amber-400 bg-amber-900/30 border border-amber-500/40 rounded px-2 py-1">{hotspotLabel} — premium switch rate applies</div>}
  </div>
);

export default SwitchSummaryCard;
