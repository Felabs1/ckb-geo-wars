import React from "react";
import { GameContext } from "./GameContext";
import { useGameEngine } from "./engine/useGameEngine";
import { buildGameContextValue } from "./engine/buildGameContextValue";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const engine = useGameEngine();
  const value = buildGameContextValue(engine);
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
