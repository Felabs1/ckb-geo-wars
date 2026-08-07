import React from "react";
import { truncateAddress } from "../../utils/stringUtils";
import SettlementLink from "./SettlementLink";

interface ReadyToEnterViewProps {
  address: string;
  busy: boolean;
  hasPledged: boolean;
  onEnterGame: () => void;
  settlementTx: string | null;
}

const ReadyToEnterView: React.FC<ReadyToEnterViewProps> = ({ address, busy, hasPledged, onEnterGame, settlementTx }) => (
  <div className="flex items-center gap-2">
    <div className="rounded-lg border border-slate-600 bg-slate-800 h-10 px-3 flex items-center"><span className="text-[11px] text-slate-300 font-mono">{truncateAddress(address, 10, 6)}</span></div>
    <button type="button" disabled={busy || !hasPledged} title={hasPledged ? "" : "Pledge a nation first"} className="cursor-pointer rounded-lg border border-emerald-500/50 transition-colors flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white gap-2 text-sm font-bold h-10 px-4" onClick={onEnterGame}>{busy ? "Entering…" : hasPledged ? "Enter Game" : "Pledge to Enter"}</button>
    {settlementTx && <SettlementLink tx={settlementTx} label="last settlement ✓" />}
  </div>
);

export default ReadyToEnterView;
