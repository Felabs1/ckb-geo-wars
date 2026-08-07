import React from "react";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import ConfirmModalHeader from "./ConfirmModalHeader";
import ConfirmModalBody from "./ConfirmModalBody";
import ConfirmModalFooter from "./ConfirmModalFooter";

interface FundFlowConfirmModalProps {
  title: string;
  subtitle: string;
  transfers: FundFlowTransfer[];
  isSimulating: boolean;
  pending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const FundFlowConfirmModal: React.FC<FundFlowConfirmModalProps> = ({ title, subtitle, transfers, isSimulating, pending, onConfirm, onCancel }) => {
  const onChain = transfers.filter((t) => t.kind === "on-chain"); const gameLedger = transfers.filter((t) => t.kind === "game-ledger");
  return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
    <div className="bg-slate-900 border border-slate-600 rounded-xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-hidden flex flex-col">
      <ConfirmModalHeader title={title} subtitle={subtitle} /><ConfirmModalBody onChain={onChain} gameLedger={gameLedger} isSimulating={isSimulating} />
      <ConfirmModalFooter pending={pending} onConfirm={onConfirm} onCancel={onCancel} />
    </div>
  </div>);
};
