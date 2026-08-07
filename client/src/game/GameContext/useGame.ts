import { useContext } from "react";
import { GameContext } from "./GameContext";
import type { GameContextValue } from "./types";

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
