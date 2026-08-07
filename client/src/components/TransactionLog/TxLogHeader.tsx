import React from "react";

const TxLogHeader: React.FC<{ tps: number }> = ({ tps }) => (
  <h3 className="text-[10px] uppercase text-slate-400 font-bold p-2 border-b border-slate-700 tracking-widest bg-slate-800 flex justify-between items-center z-10">
    <span>Global L1 State Router</span>
    <span className="text-emerald-500">{tps} TPS</span>
  </h3>
);

export default TxLogHeader;
