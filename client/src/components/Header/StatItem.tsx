import React from "react";

interface StatItemProps {
  label: string;
  value: string;
  align?: "center" | "end";
  labelClassName?: string;
  valueClassName?: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, align = "center", labelClassName = "text-slate-400", valueClassName = "text-white" }) => (
  <div className={`flex flex-col items-${align}`}>
    <span className={`text-[10px] uppercase tracking-widest ${labelClassName}`}>{label}</span>
    <span className={`font-mono font-bold ${valueClassName}`}>{value}</span>
  </div>
);

export default StatItem;
