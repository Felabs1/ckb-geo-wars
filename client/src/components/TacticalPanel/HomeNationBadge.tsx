import React from "react";

interface HomeNationBadgeProps {
  myNation: string;
  myNationColor: string;
  flag?: string;
  onChange: () => void;
}

const HomeNationBadge: React.FC<HomeNationBadgeProps> = ({ myNation, myNationColor, flag, onChange }) => (
  <div className="flex items-center gap-2 bg-slate-900 rounded-lg border border-slate-700 p-2 mb-3">
    <div className="flex-1 min-w-0">
      <div className="text-[9px] uppercase text-slate-500 tracking-wider">Home Nation</div>
      <div className="font-bold text-sm truncate flex items-center gap-2" style={{ color: myNationColor }}><span className="text-lg leading-none">{flag}</span>{myNation}</div>
    </div>
    <button type="button" onClick={onChange} className="shrink-0 px-3 py-2 rounded-lg border border-slate-600 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition">Change</button>
  </div>
);

export default HomeNationBadge;
