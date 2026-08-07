import React from "react";

interface ModalHeaderProps {
  title: string;
  subtitle: string;
  onClose: () => void;
}

const ModalHeader: React.FC<ModalHeaderProps> = ({ title, subtitle, onClose }) => (
  <div className="p-4 border-b border-slate-700 shrink-0">
    <div className="flex justify-between items-start gap-3">
      <div><h2 id="nation-picker-title" className="text-sm uppercase tracking-wider text-slate-100 font-bold">{title}</h2>
        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{subtitle}</p>
      </div>
      <button type="button" onClick={onClose} className="shrink-0 w-9 h-9 flex items-center justify-center rounded-lg border border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-white transition" aria-label="Close">✕</button>
    </div>
  </div>
);

export default ModalHeader;
