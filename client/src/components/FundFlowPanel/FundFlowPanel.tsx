import React from "react";
import type { FundFlowRecord } from "../../game/fundFlowTypes";
import FundFlowEmptyState from "./FundFlowEmptyState";
import FundFlowPanelHeader from "./FundFlowPanelHeader";
import FundFlowPanelTitle from "./FundFlowPanelTitle";
import TransferSection from "./TransferSection";

interface FundFlowPanelProps {
  record: FundFlowRecord | null;
  isSimulating: boolean;
}

const FundFlowPanel: React.FC<FundFlowPanelProps> = ({ record, isSimulating }) => {
  if (!record) return <FundFlowEmptyState />;
  const onChain = record.transfers.filter((t) => t.kind === "on-chain"); const gameLedger = record.transfers.filter((t) => t.kind === "game-ledger");
  return (<div className="bg-slate-900 rounded-xl border border-slate-600 p-3 shrink-0 text-[10px] font-mono">
    <FundFlowPanelHeader record={record} /><FundFlowPanelTitle record={record} />
    <TransferSection heading="Real CKB (Fiber)" headingClassName="text-[9px] uppercase text-sky-400 font-bold mb-1 tracking-wider" listClassName="space-y-1.5" wrapperClassName="mb-2" keyPrefix="on" transfers={onChain} useCkb={isSimulating} />
    <TransferSection heading="Conquest payment split" headingClassName="text-[9px] uppercase text-amber-400 font-bold mb-1 tracking-wider" listClassName="space-y-1.5" keyPrefix="gl" transfers={gameLedger} useCkb={isSimulating} />
  </div>);
};

export default FundFlowPanel;
