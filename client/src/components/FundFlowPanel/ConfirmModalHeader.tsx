import React from "react";

const ConfirmModalHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="p-4 border-b border-slate-700 shrink-0">
    <h2 className="text-lg font-bold text-white">{title}</h2>
    <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
  </div>
);

export default ConfirmModalHeader;
