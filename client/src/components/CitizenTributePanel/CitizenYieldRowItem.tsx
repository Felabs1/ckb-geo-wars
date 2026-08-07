import React from "react";
import type { CitizenYieldRow } from "../../game/types";

const CitizenYieldRowItem: React.FC<{ row: CitizenYieldRow }> = ({ row }) => (
  <div className={`flex justify-between items-center gap-2 p-1.5 rounded border ${row.isPlayer ? "bg-emerald-900/30 border-emerald-500/40" : "bg-slate-800/50 border-slate-700/50"}`}>
    <div className="min-w-0 flex-1">
      <span className={row.isPlayer ? "text-emerald-300 font-bold" : "text-slate-300"}>{row.label}{row.isPlayer && " (you)"}</span>
      <div className="text-slate-500 truncate">Empire ${row.empire.toFixed(2)} · {row.sharePct.toFixed(1)}% share</div>
    </div>
    <span className="text-amber-400 font-bold shrink-0">+${row.lifetimeYield.toFixed(3)}</span>
  </div>
);

export default CitizenYieldRowItem;
