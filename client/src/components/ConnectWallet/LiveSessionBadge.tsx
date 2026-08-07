import React from "react";
import { truncateAddress } from "../../utils/stringUtils";
import SettlementLink from "./SettlementLink";

interface LiveSessionBadgeProps {
  address: string;
  remaining: string;
  cap: string;
  busy: boolean;
  onCashOut: () => void;
  settlementTx: string | null;
}

const LiveSessionBadge: React.FC<LiveSessionBadgeProps> = ({ address, remaining, cap, busy, onCashOut, settlementTx }) => (
  <div className="flex items-center gap-2">
    <div className="rounded-lg border border-emerald-500/40 bg-slate-800 h-10 px-3 flex flex-col justify-center"><div className="text-sm font-semibold font-mono text-emerald-400">{remaining} / {cap} CKB</div><div className="text-[10px] text-slate-400 font-mono">{truncateAddress(address, 10, 6)}</div></div>
    <button type="button" disabled={busy} className="cursor-pointer rounded-lg border border-slate-600 transition-colors flex items-center justify-center bg-slate-800 hover:bg-slate-700 disabled:opacity-60 text-white text-sm h-10 px-4" onClick={onCashOut}>{busy ? "Settling…" : "End Game & Cash Out"}</button>
    {settlementTx && <SettlementLink tx={settlementTx} label="settled ✓" />}
  </div>
);

export default LiveSessionBadge;
