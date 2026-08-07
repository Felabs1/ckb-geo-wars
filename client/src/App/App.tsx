import React from "react";
import { GameProvider } from "../game/GameContext";
import ChainIntegration from "../components/ChainIntegration";
import AppShell from "./AppShell";

const App: React.FC = () => (
  <GameProvider>
    <ChainIntegration />
    <AppShell />
  </GameProvider>
);

export default App;
