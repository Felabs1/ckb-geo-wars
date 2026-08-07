import React from "react";

const FundFlowEmptyState: React.FC = () => (
  <div className="bg-slate-900 rounded-xl border border-slate-600 p-3 shrink-0 text-[10px] font-mono">
    <h3 className="text-[11px] uppercase text-slate-300 font-bold mb-2 tracking-wider">Fund Flow</h3>
    <p className="text-slate-500 italic">Register or conquer a territory to see wallet-to-wallet movements.</p>
  </div>
);

export default FundFlowEmptyState;
