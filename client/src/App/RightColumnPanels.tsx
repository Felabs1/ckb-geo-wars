import React from "react";
import { useGame } from "../game/GameContext";
import Leaderboard from "../components/Leaderboard";
import FundFlowPanel from "../components/FundFlowPanel";
import EconomyRulesPanel from "../components/EconomyRulesPanel";
import CitizenTributePanel from "../components/CitizenTributePanel";

const RightColumnPanels: React.FC = () => {
  const { lastFundFlow, isSimulating } = useGame();
  return (<>
    <Leaderboard />
    <FundFlowPanel record={lastFundFlow} isSimulating={isSimulating} />
    <EconomyRulesPanel />
    <CitizenTributePanel />
  </>);
};

export default RightColumnPanels;
