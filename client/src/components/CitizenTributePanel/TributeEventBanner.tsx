import React from "react";
import type { LastTributeEvent } from "../../game/types";

const TributeEventBanner: React.FC<{ event: LastTributeEvent }> = ({ event }) => (
  <div className="mb-2 p-2 rounded bg-amber-900/20 border border-amber-500/30 text-[10px] font-mono">
    <span className="text-amber-400 font-bold">Last payout:</span> ${event.totalPool.toFixed(4)} pool from {event.buyerNation} conquest
  </div>
);

export default TributeEventBanner;
