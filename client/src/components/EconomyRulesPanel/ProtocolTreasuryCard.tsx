import React from "react";
import { formatMoney } from "./formatMoney";

const ProtocolTreasuryCard: React.FC<{ protocolTreasury: number; isSimulating: boolean }> = ({ protocolTreasury, isSimulating }) => (
  <div className="flex justify-between p-2 rounded bg-slate-800 border border-violet-500/30 mb-2">
    <span className="text-violet-300">Protocol treasury</span>
    <span className="text-violet-200 font-bold">{formatMoney(protocolTreasury, isSimulating)}</span>
  </div>
);

export default ProtocolTreasuryCard;
