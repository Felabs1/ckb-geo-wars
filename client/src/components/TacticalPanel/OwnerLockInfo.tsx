import React from "react";

const OwnerLockInfo: React.FC<{ ownerLockHash: string }> = ({ ownerLockHash }) => (
  <div className="col-span-2 bg-slate-900/80 border border-slate-600 p-2 rounded text-[9px] font-mono text-slate-400 space-y-1"><div><span className="text-slate-500">Owner lock: </span><span className="text-slate-300">{ownerLockHash.slice(0, 12)}…</span></div></div>
);

export default OwnerLockInfo;
