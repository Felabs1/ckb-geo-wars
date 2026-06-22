import React from "react";
import { GameProvider } from "./game/GameContext";
import Header from "./components/Header";
import WorldMap from "./components/WorldMap";
import Leaderboard from "./components/Leaderboard";
import EconomyRulesPanel from "./components/EconomyRulesPanel";
import FundFlowPanel from "./components/FundFlowPanel";
import CitizenTributePanel from "./components/CitizenTributePanel";
import TacticalPanel from "./components/TacticalPanel";
import TransactionLog from "./components/TransactionLog";
import ToastContainer from "./components/ToastContainer";
import ChainIntegration from "./components/ChainIntegration";
import { useGame } from "./game/GameContext";

function RightColumnPanels() {
  const { lastFundFlow, isSimulating } = useGame();
  return (
    <>
      <Leaderboard />
      <FundFlowPanel record={lastFundFlow} isSimulating={isSimulating} />
      <EconomyRulesPanel />
      <CitizenTributePanel />
    </>
  );
}

function App() {
  return (
    <GameProvider>
      <ChainIntegration />
      <div className="min-h-screen flex flex-col h-screen overflow-hidden">
        <Header />

        <main className="flex-1 w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 h-full overflow-hidden">
          <WorldMap />

          <div className="lg:col-span-4 flex flex-col gap-2 h-full min-h-0">
            <div className="shrink-0">
              <TacticalPanel />
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 flex flex-col gap-2">
              <RightColumnPanels />
              <div className="shrink-0 h-32 min-h-[7rem]">
                <TransactionLog />
              </div>
            </div>
          </div>
        </main>

        <ToastContainer />
      </div>
    </GameProvider>
  );
}

export default App;
