import React from "react";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { shortenLockHash } from "../../chain/walletLabels";
import { truncateAddress } from "../../utils/stringUtils";

interface WalletBadgeProps {
  wallet: FundFlowTransfer["from"];
  highlight?: boolean;
}

function WalletBadge({ wallet, highlight }: WalletBadgeProps) {
  const display = wallet.address != null && wallet.address.length > 0 ? truncateAddress(wallet.address, 8, 6) : shortenLockHash(wallet.lockHash);
  return (
    <div className={`rounded border px-2 py-1 min-w-0 ${highlight ? "border-emerald-500/50 bg-emerald-950/40" : "border-slate-600 bg-slate-900"}`}>
      <div className="text-[9px] text-slate-400 truncate">{wallet.label}</div>
      <div className="text-[10px] font-mono text-slate-200 truncate">{display}</div>
    </div>
  );
}

export default WalletBadge;
