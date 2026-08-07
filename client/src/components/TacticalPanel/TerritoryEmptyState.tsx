import React from "react";

const TerritoryEmptyState: React.FC<{ hasPledged: boolean }> = ({ hasPledged }) => (
  <div className="text-sm text-slate-500 italic text-center border border-dashed border-slate-600 rounded-lg bg-slate-900/50 px-4 py-8">{hasPledged ? "Click a country on the map to select a target." : "Pledge allegiance first, then pick a territory."}</div>
);

export default TerritoryEmptyState;
