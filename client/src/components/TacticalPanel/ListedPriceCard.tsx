import React from "react";

const ListedPriceCard: React.FC<{ listedDisplay: string; isDiscounted: boolean }> = ({ listedDisplay, isDiscounted }) => (
  <div className="bg-slate-900 p-2 rounded border border-slate-700"><span className="text-[9px] text-slate-500 uppercase block">Listed</span><span className="text-slate-300 font-bold text-sm">{listedDisplay}{isDiscounted && <span className="text-[9px] text-emerald-400 ml-1">−50%</span>}</span></div>
);

export default ListedPriceCard;
