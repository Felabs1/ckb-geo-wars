import type { Bot, Nation } from "../../../types";

export function buildInitialBots(nations: Record<string, Nation>): Bot[] {
  return Object.keys(nations).map((nation, index) => ({ id: `bot_${index}`, nation }));
}
