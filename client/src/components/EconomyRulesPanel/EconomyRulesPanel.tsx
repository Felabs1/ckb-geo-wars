import React from "react";
import { useGame } from "../../game/GameContext";
import SeasonTimeCard from "./SeasonTimeCard";
import LateSeasonBanner from "./LateSeasonBanner";
import RulesList from "./RulesList";
import ProtocolTreasuryCard from "./ProtocolTreasuryCard";
import LastConquestBreakdownCard from "./LastConquestBreakdownCard";

const EconomyRulesPanel: React.FC = () => {
  const { protocolTreasury, lastConquestBreakdown, seasonProgress, seasonTimeRemaining, isSimulating } = useGame();
  return (<div className="bg-slate-900 rounded-xl border border-slate-600 p-3 shrink-0 text-[10px] font-mono"><h3 className="text-[11px] uppercase text-slate-300 font-bold mb-2 tracking-wider">Season 1 · Economy Rules (live)</h3>
    <SeasonTimeCard seasonTimeRemaining={seasonTimeRemaining} />
    {seasonProgress >= 0.5 && <LateSeasonBanner />}
    <RulesList isSimulating={isSimulating} />
    <ProtocolTreasuryCard protocolTreasury={protocolTreasury} isSimulating={isSimulating} />
    {lastConquestBreakdown && <LastConquestBreakdownCard breakdown={lastConquestBreakdown} isSimulating={isSimulating} />}
  </div>);
};

export default EconomyRulesPanel;
