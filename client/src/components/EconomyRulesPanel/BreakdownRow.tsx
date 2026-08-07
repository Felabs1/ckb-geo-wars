import React from "react";

interface BreakdownRowProps {
  label: string;
  value: string;
  valueClassName?: string;
}

const BreakdownRow: React.FC<BreakdownRowProps> = ({ label, value, valueClassName = "" }) => (
  <div className="flex justify-between">
    <span className="text-slate-500">{label}</span>
    <span className={valueClassName}>{value}</span>
  </div>
);

export default BreakdownRow;
