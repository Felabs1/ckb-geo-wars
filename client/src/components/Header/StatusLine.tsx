import React from "react";

interface StatusLineProps {
  liveSession: boolean;
  hasPledged: boolean;
  myNation: string;
}

const StatusLine: React.FC<StatusLineProps> = ({ liveSession, hasPledged, myNation }) => (
  <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
    <span className={`w-2 h-2 rounded-full ${liveSession ? "bg-emerald-500" : "bg-amber-500"}`} />
    <span>
      {hasPledged ? `SEASON 1 · ${myNation.toUpperCase()}` : "SANDBOX · UNPLEDGED"}
      {liveSession && <span className="text-emerald-400"> · FIBER LIVE</span>}
    </span>
  </div>
);

export default StatusLine;
