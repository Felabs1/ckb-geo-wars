import React from "react";
import { getHotspotLabel } from "../game/allegiance";

interface NationSwitchModalProps {
  fromNation: string;
  toNation: string;
  toFlag: string;
  fee: number;
  hotspotRank: number | null;
  wallet: number;
  onConfirm: () => void;
  onCancel: () => void;
}

const NationSwitchModal: React.FC<NationSwitchModalProps> = ({
  fromNation,
  toNation,
  toFlag,
  fee,
  hotspotRank,
  wallet,
  onConfirm,
  onCancel,
}) => {
  const canAfford = wallet >= fee;
  const hotspotLabel = getHotspotLabel(hotspotRank);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div
        className="bg-slate-900 border border-slate-600 rounded-xl shadow-2xl max-w-sm w-full p-5 font-mono"
        role="dialog"
        aria-labelledby="switch-nation-title"
      >
        <h2
          id="switch-nation-title"
          className="text-sm uppercase tracking-wider text-slate-300 font-bold mb-4"
        >
          Switch Home Nation
        </h2>

        <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 mb-4 text-sm space-y-2">
          <div className="flex justify-between text-slate-400">
            <span>Current</span>
            <span className="text-slate-200">{fromNation}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">New allegiance</span>
            <span className="text-white font-bold flex items-center gap-2">
              <span className="text-lg">{toFlag}</span>
              {toNation}
            </span>
          </div>
          {hotspotLabel && (
            <div className="text-[10px] text-amber-400 bg-amber-900/30 border border-amber-500/40 rounded px-2 py-1">
              {hotspotLabel} — premium switch rate applies
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mb-4 p-3 bg-slate-800 rounded border border-emerald-500/30">
          <span className="text-[10px] uppercase text-slate-400">
            Switch fee
          </span>
          <span className="text-emerald-400 font-bold text-lg">${fee.toFixed(3)}</span>
        </div>

        {!canAfford && (
          <p className="text-red-400 text-xs mb-4">
            Insufficient balance. You need ${fee.toFixed(3)} but have $
            {wallet.toFixed(3)}.
          </p>
        )}

        <p className="text-[10px] text-slate-500 mb-4 leading-relaxed">
          First pledge each season is free. Changing faction later routes CKB to
          the protocol treasury.
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 rounded border border-slate-600 text-slate-300 hover:bg-slate-800 transition text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={!canAfford}
            className={`flex-1 py-2 rounded font-bold text-sm transition ${
              canAfford
                ? "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400"
                : "bg-slate-700 text-slate-500 cursor-not-allowed border border-slate-600"
            }`}
          >
            Confirm switch
          </button>
        </div>
      </div>
    </div>
  );
};

export default NationSwitchModal;
