import React from "react";
import { useGame } from "../game/GameContext";
import {
  MAX_CITIZEN_TRIBUTE_SHARE,
  MIN_EMPIRE_FOR_TRIBUTE,
  TRIBUTE_RATE,
  PROTOCOL_FEE_RATE,
  KINGMAKER_BONUS_RATE,
} from "../game/economy";

const EconomyRulesPanel: React.FC = () => {
  const {
    protocolTreasury,
    lastConquestBreakdown,
    seasonProgress,
    seasonTimeRemaining,
    isSimulating,
  } = useGame();

  const fmt = (n: number) =>
    isSimulating ? `${n.toFixed(4)} CKB` : `$${n.toFixed(3)}`;
  const fmtSmall = (n: number) =>
    isSimulating ? `${n.toFixed(4)} CKB` : `$${n.toFixed(4)}`;

  const mins = Math.floor(seasonTimeRemaining / 60000);
  const secs = Math.floor((seasonTimeRemaining % 60000) / 1000);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-600 p-3 shrink-0 text-[10px] font-mono">
      <h3 className="text-[11px] uppercase text-slate-300 font-bold mb-2 tracking-wider">
        Season 1 · Economy Rules (live)
      </h3>

      <div className="flex justify-between items-center mb-2 p-2 rounded bg-slate-800 border border-slate-700">
        <span className="text-slate-400">Time left</span>
        <span className="text-white font-bold">
          {mins}:{secs.toString().padStart(2, "0")}
        </span>
      </div>

      {seasonProgress >= 0.5 && (
        <div className="mb-2 p-1.5 rounded bg-emerald-900/30 border border-emerald-500/40 text-emerald-300">
          Late season: unclaimed tiles 50% off
        </div>
      )}

      <ul className="text-slate-400 space-y-1 mb-2 leading-relaxed list-none">
        <li>
          • Pay <span className="text-white">listed × 1.20</span> on conquest
        </li>
        <li>
          • Seller: payment − {PROTOCOL_FEE_RATE * 100}% protocol −{" "}
          {TRIBUTE_RATE * 100}% tribute
        </li>
        <li>
          • Tribute {TRIBUTE_RATE * 100}% total → Top 3 pools (post-conquest
          rank)
        </li>
        <li>
          • Need ≥{isSimulating ? "0.001 CKB" : `$${MIN_EMPIRE_FOR_TRIBUTE}`} empire; max{" "}
          {MAX_CITIZEN_TRIBUTE_SHARE * 100}% pool / citizen
        </li>
        <li>
          • Kingmaker: +{KINGMAKER_BONUS_RATE * 100}% if you knock nation off
          Top 3
        </li>
      </ul>

      <div className="flex justify-between p-2 rounded bg-slate-800 border border-violet-500/30 mb-2">
        <span className="text-violet-300">Protocol treasury</span>
        <span className="text-violet-200 font-bold">
          {fmt(protocolTreasury)}
        </span>
      </div>

      {lastConquestBreakdown && (
        <div className="p-2 rounded bg-slate-800/80 border border-slate-600 space-y-1">
          <div className="text-slate-300 font-bold uppercase text-[9px]">
            Last conquest · {lastConquestBreakdown.tileName}
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Listed</span>
            <span>{fmt(lastConquestBreakdown.listedPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Buyer paid</span>
            <span className="text-white">{fmt(lastConquestBreakdown.payment)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Seller got</span>
            <span className="text-emerald-400">
              {fmt(lastConquestBreakdown.sellerPayout)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Protocol</span>
            <span className="text-violet-400">
              +{fmtSmall(lastConquestBreakdown.protocolFee)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Tribute pool</span>
            <span className="text-amber-400">
              +{fmtSmall(lastConquestBreakdown.tributePool)}
            </span>
          </div>
          {lastConquestBreakdown.kingmakerBonus > 0 && (
            <div className="flex justify-between">
              <span className="text-slate-500">Kingmaker</span>
              <span className="text-red-400 font-bold">
                +{fmtSmall(lastConquestBreakdown.kingmakerBonus)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EconomyRulesPanel;
