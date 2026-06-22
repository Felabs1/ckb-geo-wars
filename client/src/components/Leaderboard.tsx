import React from "react";
import { useGame } from "../game/GameContext";

const RANK_CLASSES = ["rank-1", "rank-2", "rank-3"];

const Leaderboard: React.FC = () => {
  const { superpowerScores, nations, myNation } = useGame();

  return (
    <div className="bg-slate-900 rounded-xl border border-amber-500/50 p-3 shadow-[0_0_15px_rgba(245,158,11,0.1)] shrink-0">
      <h3 className="text-[11px] uppercase text-amber-500 font-bold mb-2 tracking-wider flex items-center gap-2">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Global Hotspots (Superpowers)
      </h3>
      <div className="text-[10px] text-slate-400 mb-2 leading-tight">
        Nations with the highest global empire value become Hotspots. Their
        citizens earn passive tribute from all global wars.
      </div>

      <div className="space-y-1 font-mono text-xs">
        {superpowerScores.length === 0 ? (
          <div className="text-slate-500 italic text-center py-2">
            {Object.keys(nations).length === 0
              ? "Calculating power dynamics..."
              : "No powers established yet."}
          </div>
        ) : (
          superpowerScores.map(({ nation, score }, index) => (
            <div
              key={nation}
              className={`flex justify-between items-center p-1 rounded bg-slate-800/50 border border-slate-700/50 ${
                nation === myNation
                  ? "bg-slate-700/80 border-slate-500"
                  : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`${RANK_CLASSES[index]} font-bold`}>
                  #{index + 1}
                </span>
                <span className="text-lg">{nations[nation]?.flag}</span>
                <span className="text-slate-200">
                  {nation.substring(0, 12)}
                  {nation.length > 12 ? "..." : ""}
                </span>
                {nation === myNation && (
                  <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1 rounded ml-1">
                    YOU
                  </span>
                )}
              </div>
              <span className="text-slate-300 font-bold">
                ${score.toFixed(2)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
