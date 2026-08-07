import React from "react";
import type { TxLogEntry } from "../../game/types";

const TxLogEntryRow: React.FC<{ entry: TxLogEntry }> = ({ entry }) => (
  <div className={`${entry.colorClass} py-0.5 border-b border-slate-800/50`}>
    {`> ${entry.message}`}
  </div>
);

export default TxLogEntryRow;
