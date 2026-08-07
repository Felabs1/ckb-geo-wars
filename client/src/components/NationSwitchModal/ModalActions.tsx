import React from "react";

interface ModalActionsProps {
  canAfford: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const ModalActions: React.FC<ModalActionsProps> = ({ canAfford, onCancel, onConfirm }) => (
  <div className="flex gap-2">
    <button type="button" onClick={onCancel} className="flex-1 py-2 rounded border border-slate-600 text-slate-300 hover:bg-slate-800 transition text-sm">Cancel</button>
    <button type="button" onClick={onConfirm} disabled={!canAfford} className={`flex-1 py-2 rounded font-bold text-sm transition ${canAfford ? "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400" : "bg-slate-700 text-slate-500 cursor-not-allowed border border-slate-600"}`}>
      Confirm switch
    </button>
  </div>
);

export default ModalActions;
