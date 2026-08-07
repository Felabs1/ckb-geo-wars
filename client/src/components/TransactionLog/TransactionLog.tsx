import React from "react";
import { useGame } from "../../game/GameContext";
import TxLogHeader from "./TxLogHeader";
import TxLogEntryRow from "./TxLogEntryRow";

const TransactionLog: React.FC = () => {
  const { txLog, tps } = useGame();
  return (<div className="h-full bg-slate-900 rounded-xl border border-slate-700 flex flex-col overflow-hidden shadow-inner relative">
    <TxLogHeader tps={tps} />
    <div className="flex-1 p-3 overflow-y-auto log-scroll space-y-1 font-mono text-[11px] leading-tight flex flex-col-reverse relative z-10">
      {txLog.map((entry) => <TxLogEntryRow key={entry.id} entry={entry} />)}
    </div>
  </div>);
};

export default TransactionLog;
