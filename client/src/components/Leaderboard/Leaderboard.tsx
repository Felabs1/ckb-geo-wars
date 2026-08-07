import React from "react";
import { useGame } from "../../game/GameContext";
import LeaderboardIcon from "./LeaderboardIcon";
import LeaderboardEmptyState from "./LeaderboardEmptyState";
import LeaderboardRow from "./LeaderboardRow";

const Leaderboard: React.FC = () => {
  const { superpowerScores, nations, myNation } = useGame();
  return (<div className="bg-slate-900 rounded-xl border border-amber-500/50 p-3 shadow-[0_0_15px_rgba(245,158,11,0.1)] shrink-0">
    <h3 className="text-[11px] uppercase text-amber-500 font-bold mb-2 tracking-wider flex items-center gap-2"><LeaderboardIcon />Global Hotspots (Superpowers)</h3>
    <div className="text-[10px] text-slate-400 mb-2 leading-tight">Nations with the highest global empire value become Hotspots. Their citizens earn passive tribute from all global wars.</div>
    <div className="space-y-1 font-mono text-xs">
      {superpowerScores.length === 0 ? <LeaderboardEmptyState hasNations={Object.keys(nations).length > 0} /> : superpowerScores.map((entry, index) => <LeaderboardRow key={entry.nation} entry={entry} index={index} nation={nations[entry.nation]} isMine={entry.nation === myNation} />)}
    </div>
  </div>);
};

export default Leaderboard;
