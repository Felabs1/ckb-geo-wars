interface TransferRowFooterProps {
  isOnChain: boolean;
  note?: string;
}

function TransferRowFooter({ isOnChain, note }: TransferRowFooterProps) {
  return (
    <div className="flex items-center gap-2 text-[9px]">
      <span className={`uppercase tracking-wider px-1.5 py-0.5 rounded ${isOnChain ? "bg-sky-900/50 text-sky-300 border border-sky-700/50" : "bg-amber-900/40 text-amber-300 border border-amber-700/40"}`}>{isOnChain ? "On-chain CKB" : "Game ledger"}</span>
      {note && <span className="text-slate-500 truncate">{note}</span>}
    </div>
  );
}

export default TransferRowFooter;
