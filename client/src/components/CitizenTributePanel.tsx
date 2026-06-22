import React from "react";
import { useGame } from "../game/GameContext";

const CitizenTributePanel: React.FC = () => {
  const {
    hasPledged,
    myNation,
    nations,
    citizenYieldRows,
    lastTributeEvent,
    topSuperpowers,
  } = useGame();

  if (!hasPledged) {
    return (
      <div className="bg-slate-900 rounded-xl border border-slate-700 p-3 shrink-0">
        <h3 className="text-[11px] uppercase text-slate-400 font-bold mb-1 tracking-wider">
          Citizen Tribute Pool
        </h3>
        <p className="text-[10px] text-slate-500 italic">
          Pledge allegiance to see how yield splits among citizens.
        </p>
      </div>
    );
  }

  const isHotspot = topSuperpowers.includes(myNation);
  const flag = nations[myNation]?.flag ?? "🏳️";

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-3 shrink-0">
      <h3 className="text-[11px] uppercase text-emerald-400 font-bold mb-1 tracking-wider flex items-center gap-2">
        <span>{flag}</span>
        {myNation} — Citizen Pool
        {isHotspot && (
          <span className="text-[8px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded">
            HOTSPOT
          </span>
        )}
      </h3>
      <p className="text-[10px] text-slate-400 mb-2 leading-tight">
        2% tribute (Top 3, post-conquest rank). Need land ≥ $0.001; max 40% /
        citizen. Rest → protocol.
      </p>

      {lastTributeEvent && lastTributeEvent.nation === myNation && (
        <div className="mb-2 p-2 rounded bg-amber-900/20 border border-amber-500/30 text-[10px] font-mono">
          <span className="text-amber-400 font-bold">Last payout:</span>{" "}
          ${lastTributeEvent.totalPool.toFixed(4)} pool from{" "}
          {lastTributeEvent.buyerNation} conquest
        </div>
      )}

      <div className="max-h-36 overflow-y-auto custom-scrollbar space-y-1 font-mono text-[10px]">
        {citizenYieldRows.map((row) => (
          <div
            key={row.citizenId}
            className={`flex justify-between items-center gap-2 p-1.5 rounded border ${
              row.isPlayer
                ? "bg-emerald-900/30 border-emerald-500/40"
                : "bg-slate-800/50 border-slate-700/50"
            }`}
          >
            <div className="min-w-0 flex-1">
              <span
                className={
                  row.isPlayer ? "text-emerald-300 font-bold" : "text-slate-300"
                }
              >
                {row.label}
                {row.isPlayer && " (you)"}
              </span>
              <div className="text-slate-500 truncate">
                Empire ${row.empire.toFixed(2)} · {row.sharePct.toFixed(1)}%
                share
              </div>
            </div>
            <span className="text-amber-400 font-bold shrink-0">
              +${row.lifetimeYield.toFixed(3)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CitizenTributePanel;
