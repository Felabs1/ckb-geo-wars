import React from "react";
import StatItem from "./StatItem";
import { formatStatMoney } from "./formatStatMoney";

interface StatsBarProps {
  ownedValue: number;
  totalYield: number;
  wallet: number;
  isSimulating: boolean;
}

const StatsBar: React.FC<StatsBarProps> = ({ ownedValue, totalYield, wallet, isSimulating }) => (
  <div className="flex items-center gap-6 bg-slate-800 px-4 py-2 rounded-lg border border-slate-600 shadow-inner">
    <StatItem label="Empire Value" value={formatStatMoney(ownedValue, 2, isSimulating)} />
    <div className="w-px h-8 bg-slate-600" />
    <StatItem label="Tribute Yield" value={formatStatMoney(totalYield, 3, isSimulating)} labelClassName="text-amber-400" valueClassName="text-amber-400" />
    <div className="w-px h-8 bg-slate-600" />
    <StatItem label="Game Balance" value={formatStatMoney(wallet, 3, isSimulating)} align="end" valueClassName="text-lg text-emerald-400" />
  </div>
);

export default StatsBar;
