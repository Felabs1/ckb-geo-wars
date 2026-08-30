import React from "react";
import StatItem from "./StatItem";
import SandboxStats from "./SandboxStats";
import { formatStatMoney } from "./formatStatMoney";

interface StatsBarProps {
  ownedValue: number;
  totalYield: number;
  wallet: number;
  liveSession: boolean;
}

/**
 * Empire Value is honest in both modes — it sums real server-tile prices for
 * tiles I own (see buildServerUpdatedTile.ts), so it's accurate whether or
 * not a live session is active. Tribute Yield and Game Balance are not: both
 * are sandbox-economy numbers (useWalletState's fake `wallet`, and tribute
 * distribution, which only runs in the demo path) that stop updating the
 * moment a live session starts but would otherwise keep showing as if real.
 * The player's actual live balance is already shown next to Connect Wallet
 * (LiveSessionBadge, sourced from Fikey's own session.remaining) — so during
 * a live session these two are hidden rather than displaying a stale number
 * labelled CKB.
 */
const StatsBar: React.FC<StatsBarProps> = ({ ownedValue, totalYield, wallet, liveSession }) => (
  <div className="flex items-center gap-6 bg-slate-800 px-4 py-2 rounded-lg border border-slate-600 shadow-inner">
    <StatItem label="Empire Value" value={formatStatMoney(ownedValue, 2, liveSession)} />
    {!liveSession && <SandboxStats totalYield={totalYield} wallet={wallet} />}
  </div>
);

export default StatsBar;
