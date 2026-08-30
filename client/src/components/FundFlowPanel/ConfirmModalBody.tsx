import React from "react";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import TransferSection from "./TransferSection";
import SimulatingNotice from "./SimulatingNotice";

interface ConfirmModalBodyProps {
  onChain: FundFlowTransfer[];
  gameLedger: FundFlowTransfer[];
  isSimulating: boolean;
}

const ConfirmModalBody: React.FC<ConfirmModalBodyProps> = ({ onChain, gameLedger, isSimulating }) => (
  <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
    <TransferSection heading="Real CKB — from your wallet" headingClassName="text-[10px] uppercase text-sky-400 font-bold mb-2" listClassName="space-y-2" keyPrefix="c-on" transfers={onChain} useCkb={isSimulating} />
    <TransferSection heading="Payment split (game ledger)" headingClassName="text-[10px] uppercase text-amber-400 font-bold mb-2" listClassName="space-y-2" keyPrefix="c-gl" transfers={gameLedger} useCkb={isSimulating} />
    {isSimulating && <SimulatingNotice />}
  </div>
);

export default ConfirmModalBody;
