import React from "react";
import type { FundFlowRecord } from "../../game/fundFlowTypes";

const FundFlowPanelTitle: React.FC<{ record: FundFlowRecord }> = ({ record }) => (
  <div className="text-slate-400 mb-2">
    <span className="text-white font-bold">{record.title}</span>
    {record.txHash && <span className="block text-[9px] text-slate-500 mt-0.5 truncate">{record.txHash}</span>}
  </div>
);

export default FundFlowPanelTitle;
