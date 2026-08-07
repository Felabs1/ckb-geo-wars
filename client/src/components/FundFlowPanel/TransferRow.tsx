import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { formatAmount } from "./formatAmount";
import TransferRowHeader from "./TransferRowHeader";
import TransferRowFooter from "./TransferRowFooter";

interface TransferRowProps {
  transfer: FundFlowTransfer;
  useCkb: boolean;
}

function TransferRow({ transfer, useCkb }: TransferRowProps) {
  const isOnChain = transfer.kind === "on-chain";
  return (
    <div className="rounded border border-slate-700 bg-slate-900/60 p-2 space-y-1.5">
      <TransferRowHeader transfer={transfer} isOnChain={isOnChain} amount={formatAmount(transfer, useCkb)} />
      <TransferRowFooter isOnChain={isOnChain} note={transfer.note} />
    </div>
  );
}

export default TransferRow;
