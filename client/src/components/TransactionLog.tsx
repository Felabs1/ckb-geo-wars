import React from "react";
import { useGame } from "../game/GameContext";

const TransactionLog: React.FC = () => {
  const { txLog, tps } = useGame();

  return (
    <div className="h-full bg-slate-900 rounded-xl border border-slate-700 flex flex-col overflow-hidden shadow-inner relative">
      <h3 className="text-[10px] uppercase text-slate-400 font-bold p-2 border-b border-slate-700 tracking-widest bg-slate-800 flex justify-between items-center z-10">
        <span>Global L1 State Router</span>
        <span className="text-emerald-500">{tps} TPS</span>
      </h3>
      <div className="flex-1 p-3 overflow-y-auto log-scroll space-y-1 font-mono text-[11px] leading-tight flex flex-col-reverse relative z-10">
        {txLog.map((entry) => (
          <div
            key={entry.id}
            className={`${entry.colorClass} py-0.5 border-b border-slate-800/50`}
          >
            {`> ${entry.message}`}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionLog;
