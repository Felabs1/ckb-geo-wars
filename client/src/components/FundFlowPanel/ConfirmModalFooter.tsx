import React from "react";

interface ConfirmModalFooterProps {
  pending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModalFooter: React.FC<ConfirmModalFooterProps> = ({ pending, onConfirm, onCancel }) => (
  <div className="p-4 border-t border-slate-700 flex gap-2 shrink-0">
    <button type="button" onClick={onCancel} disabled={pending} className="flex-1 py-2.5 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition disabled:opacity-50">Cancel</button>
    <button type="button" onClick={onConfirm} disabled={pending} className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition disabled:opacity-50">{pending ? "Signing…" : "Sign with JoyID"}</button>
  </div>
);

export default ConfirmModalFooter;
