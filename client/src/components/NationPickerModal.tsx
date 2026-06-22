import React from "react";
import {
  getHotspotRank,
  getSwitchFee,
} from "../game/allegiance";

interface NationPickerModalProps {
  title: string;
  subtitle: string;
  nations: Record<string, { id: string; color: string; flag: string }>;
  sortedNations: string[];
  myNation: string;
  hasPledged: boolean;
  topSuperpowers: string[];
  onSelect: (nation: string, color: string) => void;
  onClose: () => void;
}

const NationPickerModal: React.FC<NationPickerModalProps> = ({
  title,
  subtitle,
  nations,
  sortedNations,
  myNation,
  hasPledged,
  topSuperpowers,
  onSelect,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-slate-600 rounded-t-2xl sm:rounded-xl shadow-2xl w-full sm:max-w-lg max-h-[85vh] flex flex-col"
        role="dialog"
        aria-labelledby="nation-picker-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-700 shrink-0">
          <div className="flex justify-between items-start gap-3">
            <div>
              <h2
                id="nation-picker-title"
                className="text-sm uppercase tracking-wider text-slate-100 font-bold"
              >
                {title}
              </h2>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                {subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 w-9 h-9 flex items-center justify-center rounded-lg border border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-white transition"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar min-h-0">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {sortedNations.map((nation) => {
              const data = nations[nation];
              const isActive = nation === myNation;
              const rank = getHotspotRank(nation, topSuperpowers);
              const switchFee = hasPledged
                ? getSwitchFee(nation, topSuperpowers)
                : 0;
              const shortName =
                nation.length > 10
                  ? `${nation.substring(0, 8)}…`
                  : nation;

              return (
                <button
                  key={nation}
                  type="button"
                  onClick={() => !isActive && onSelect(nation, data.color)}
                  disabled={isActive}
                  className={`relative flex flex-col items-center justify-center min-h-[72px] p-2 rounded-lg border transition active:scale-95 ${
                    isActive
                      ? "bg-slate-700 border-slate-500 opacity-100 cursor-default"
                      : "bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-500 cursor-pointer"
                  }`}
                  style={
                    isActive
                      ? {
                          borderColor: data.color,
                          boxShadow: `0 0 10px ${data.color}50`,
                        }
                      : undefined
                  }
                >
                  {rank !== null && (
                    <span className="absolute top-1 right-1 text-[8px] bg-amber-500 text-black font-bold w-4 h-4 flex items-center justify-center rounded-full">
                      {rank + 1}
                    </span>
                  )}
                  <span className="text-2xl leading-none mb-1">{data.flag}</span>
                  <span className="text-[10px] text-slate-200 text-center leading-tight line-clamp-2 w-full px-0.5">
                    {shortName}
                  </span>
                  <span
                    className={`text-[9px] font-bold mt-0.5 ${
                      isActive
                        ? "text-slate-400"
                        : hasPledged
                          ? "text-emerald-400"
                          : "text-emerald-500"
                    }`}
                  >
                    {isActive
                      ? "CURRENT"
                      : hasPledged
                        ? `$${switchFee.toFixed(2)}`
                        : "FREE"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NationPickerModal;
