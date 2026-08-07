import React from "react";
import type { Nation, SuperpowerScore } from "../../game/types";
import { RANK_CLASSES } from "./constants";

interface LeaderboardRowProps {
  entry: SuperpowerScore;
  index: number;
  nation: Nation | undefined;
  isMine: boolean;
}

const LeaderboardRow: React.FC<LeaderboardRowProps> = ({ entry, index, nation, isMine }) => (
  <div className={`flex justify-between items-center p-1 rounded bg-slate-800/50 border border-slate-700/50 ${isMine ? "bg-slate-700/80 border-slate-500" : ""}`}>
    <div className="flex items-center gap-2">
      <span className={`${RANK_CLASSES[index]} font-bold`}>#{index + 1}</span><span className="text-lg">{nation?.flag}</span>
      <span className="text-slate-200">{entry.nation.substring(0, 12)}{entry.nation.length > 12 ? "..." : ""}</span>
      {isMine && <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1 rounded ml-1">YOU</span>}
    </div>
    <span className="text-slate-300 font-bold">${entry.score.toFixed(2)}</span>
  </div>
);

export default LeaderboardRow;
