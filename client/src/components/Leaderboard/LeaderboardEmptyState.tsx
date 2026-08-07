import React from "react";

const LeaderboardEmptyState: React.FC<{ hasNations: boolean }> = ({ hasNations }) => (
  <div className="text-slate-500 italic text-center py-2">
    {hasNations ? "No powers established yet." : "Calculating power dynamics..."}
  </div>
);

export default LeaderboardEmptyState;
