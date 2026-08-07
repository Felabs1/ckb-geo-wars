import React from "react";

const SeasonTimeCard: React.FC<{ seasonTimeRemaining: number }> = ({ seasonTimeRemaining }) => {
  const mins = Math.floor(seasonTimeRemaining / 60000);
  const secs = Math.floor((seasonTimeRemaining % 60000) / 1000);
  return (
    <div className="flex justify-between items-center mb-2 p-2 rounded bg-slate-800 border border-slate-700">
      <span className="text-slate-400">Time left</span>
      <span className="text-white font-bold">{mins}:{secs.toString().padStart(2, "0")}</span>
    </div>
  );
};

export default SeasonTimeCard;
