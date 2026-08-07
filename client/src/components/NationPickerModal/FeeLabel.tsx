import React from "react";

interface FeeLabelProps {
  isActive: boolean;
  hasPledged: boolean;
  switchFee: number;
}

const FeeLabel: React.FC<FeeLabelProps> = ({ isActive, hasPledged, switchFee }) => (
  <span className={`text-[9px] font-bold mt-0.5 ${isActive ? "text-slate-400" : hasPledged ? "text-emerald-400" : "text-emerald-500"}`}>
    {isActive ? "CURRENT" : hasPledged ? `$${switchFee.toFixed(2)}` : "FREE"}
  </span>
);

export default FeeLabel;
