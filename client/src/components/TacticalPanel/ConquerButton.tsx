import React from "react";

interface ConquerButtonProps {
  disabled: boolean;
  canExecute: boolean;
  className: string;
  onClick: () => void;
  label: string;
}

const ConquerButton: React.FC<ConquerButtonProps> = ({ disabled, canExecute, className, onClick, label }) => (
  <button type="button" onClick={onClick} disabled={disabled} className={className}>
    {canExecute && <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
    <span>{label}</span>
  </button>
);

export default ConquerButton;
