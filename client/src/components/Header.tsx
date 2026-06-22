import React from "react";
import ConnectWallet from "./ConnectWallet";
import { useGame } from "../game/GameContext";

const Header: React.FC = () => {
  const { wallet, totalYield, ownedValue, isSimulating, hasPledged, myNation } =
    useGame();

  return (
    <header className="bg-slate-900 border-b border-slate-700 p-3 flex justify-between items-center shadow-lg z-20 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 flex items-center justify-center font-bold text-white shadow-[0_0_10px_rgba(0,0,0,0.5)]">
          <svg
            className="w-6 h-6 text-emerald-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider text-slate-100">
            CKB GEO-WARS
          </h1>
          <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isSimulating ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <span>
              {hasPledged
                ? `SEASON 1 · ${myNation.toUpperCase()}`
                : "TESTNET: STANDBY · UNPLEDGED"}
              {isSimulating && hasPledged && (
                <span className="text-emerald-400"> · L1 LINKED</span>
              )}
              {isSimulating && !hasPledged && (
                <span className="text-emerald-400"> · CHAIN READY</span>
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-6 bg-slate-800 px-4 py-2 rounded-lg border border-slate-600 shadow-inner">
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">
              Empire Value
            </span>
            <span className="font-mono font-bold text-white">
              {isSimulating
                ? `${ownedValue.toFixed(2)} CKB`
                : `$${ownedValue.toFixed(2)}`}
            </span>
          </div>
          <div className="w-px h-8 bg-slate-600" />
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-amber-400 uppercase tracking-widest">
              Tribute Yield
            </span>
            <span className="font-mono font-bold text-amber-400">
              {isSimulating
                ? `${totalYield.toFixed(3)} CKB`
                : `$${totalYield.toFixed(3)}`}
            </span>
          </div>
          <div className="w-px h-8 bg-slate-600" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">
              {isSimulating ? "Game Balance" : "Game Balance"}
            </span>
            <span className="font-mono text-lg font-bold text-emerald-400">
              {isSimulating
                ? `${wallet.toFixed(3)} CKB`
                : `$${wallet.toFixed(3)}`}
            </span>
          </div>
        </div>
        <ConnectWallet />
      </div>
    </header>
  );
};

export default Header;
