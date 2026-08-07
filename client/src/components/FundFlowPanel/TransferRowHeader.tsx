import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import WalletBadge from "./WalletBadge";

interface TransferRowHeaderProps {
  transfer: FundFlowTransfer;
  isOnChain: boolean;
  amount: string;
}

function TransferRowHeader({ transfer, isOnChain, amount }: TransferRowHeaderProps) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <WalletBadge wallet={transfer.from} highlight={transfer.from.label.includes("JoyID")} /><span className="text-slate-500 text-xs shrink-0">→</span><WalletBadge wallet={transfer.to} /><span className={`ml-auto font-mono font-bold text-xs shrink-0 ${isOnChain ? "text-sky-300" : "text-amber-300"}`}>{amount}</span>
    </div>
  );
}

export default TransferRowHeader;
