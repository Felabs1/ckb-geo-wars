import React from "react";

const PledgeStepButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button type="button" onClick={onClick} className="w-full py-3 px-4 rounded-lg border-2 border-dashed border-amber-500/60 bg-amber-900/20 hover:bg-amber-900/40 transition text-left mb-3">
    <div className="text-[10px] uppercase text-amber-400 font-bold tracking-wider mb-1">Step 1 · Pledge Allegiance</div>
    <div className="text-sm text-white font-bold">Choose your Home Nation — free</div>
  </button>
);

export default PledgeStepButton;
