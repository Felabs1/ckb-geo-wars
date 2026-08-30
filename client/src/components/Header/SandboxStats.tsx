import React from "react";
import StatItem from "./StatItem";
import { formatStatMoney } from "./formatStatMoney";

interface SandboxStatsProps {
  totalYield: number;
  wallet: number;
}

/** Only meaningful outside a live session — see StatsBar.tsx for why. */
const SandboxStats: React.FC<SandboxStatsProps> = ({ totalYield, wallet }) => (
  <>
    <div className="w-px h-8 bg-slate-600" />
    <StatItem label="Tribute Yield" value={formatStatMoney(totalYield, 3, false)} labelClassName="text-amber-400" valueClassName="text-amber-400" />
    <div className="w-px h-8 bg-slate-600" />
    <StatItem label="Game Balance" value={formatStatMoney(wallet, 3, false)} align="end" valueClassName="text-lg text-emerald-400" />
  </>
);

export default SandboxStats;
