import React from "react";

interface StatusLineProps {
  isSimulating: boolean;
  hasPledged: boolean;
  myNation: string;
}

const StatusLine: React.FC<StatusLineProps> = ({ isSimulating, hasPledged, myNation }) => (
  <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
    <span className={`w-2 h-2 rounded-full ${isSimulating ? "bg-emerald-500" : "bg-amber-500"}`} />
    <span>
      {hasPledged ? `SEASON 1 · ${myNation.toUpperCase()}` : "TESTNET: STANDBY · UNPLEDGED"}
      {isSimulating && hasPledged && <span className="text-emerald-400"> · L1 LINKED</span>}
      {isSimulating && !hasPledged && <span className="text-emerald-400"> · CHAIN READY</span>}
    </span>
  </div>
);

export default StatusLine;
