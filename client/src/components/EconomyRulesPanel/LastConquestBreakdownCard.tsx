import React from "react";
import type { ConquestTxBreakdown } from "../../game/types";
import { formatMoney } from "./formatMoney";
import { formatMoneySmall } from "./formatMoneySmall";
import BreakdownRow from "./BreakdownRow";

const LastConquestBreakdownCard: React.FC<{ breakdown: ConquestTxBreakdown; isSimulating: boolean }> = ({ breakdown, isSimulating }) => (
  <div className="p-2 rounded bg-slate-800/80 border border-slate-600 space-y-1"><div className="text-slate-300 font-bold uppercase text-[9px]">Last conquest · {breakdown.tileName}</div>
    <BreakdownRow label="Listed" value={formatMoney(breakdown.listedPrice, isSimulating)} />
    <BreakdownRow label="Buyer paid" value={formatMoney(breakdown.payment, isSimulating)} valueClassName="text-white" />
    <BreakdownRow label="Seller got" value={formatMoney(breakdown.sellerPayout, isSimulating)} valueClassName="text-emerald-400" />
    <BreakdownRow label="Protocol" value={`+${formatMoneySmall(breakdown.protocolFee, isSimulating)}`} valueClassName="text-violet-400" />
    <BreakdownRow label="Tribute pool" value={`+${formatMoneySmall(breakdown.tributePool, isSimulating)}`} valueClassName="text-amber-400" />
    {breakdown.kingmakerBonus > 0 && <BreakdownRow label="Kingmaker" value={`+${formatMoneySmall(breakdown.kingmakerBonus, isSimulating)}`} valueClassName="text-red-400 font-bold" />}
  </div>
);

export default LastConquestBreakdownCard;
