import React from "react";
import type { FundFlowRecord } from "../../game/fundFlowTypes";

const FundFlowPanelHeader: React.FC<{ record: FundFlowRecord }> = ({ record }) => (
  <div className="flex justify-between items-start gap-2 mb-2">
    <h3 className="text-[11px] uppercase text-slate-300 font-bold tracking-wider">Fund Flow</h3>
    {record.explorerUrl && <a href={record.explorerUrl} target="_blank" rel="noopener noreferrer" className="text-[9px] text-sky-400 hover:text-sky-300 underline shrink-0">Explorer ↗</a>}
  </div>
);

export default FundFlowPanelHeader;
