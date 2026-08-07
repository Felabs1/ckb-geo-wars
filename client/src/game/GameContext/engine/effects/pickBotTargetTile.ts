import type { Tile, Bot } from "../../../types";

export function pickBotTargetTile(bot: Bot, currentGrid: Record<string, Tile>, playable: string[], currentKing: string | undefined, myNation: string): Tile | undefined {
  const kingTiles = currentKing ? Object.values(currentGrid).filter((t) => t.ownerNation === currentKing && t.ownerNation !== bot.nation) : [];
  const playerTiles = Object.values(currentGrid).filter((t) => t.ownerId === "You" && bot.nation !== myNation);
  const roll = Math.random();
  let targetId: string | null = null;
  if (roll < 0.3 && kingTiles.length > 0) targetId = kingTiles[Math.floor(Math.random() * kingTiles.length)].id;
  else if (roll < 0.5 && playerTiles.length > 0) targetId = playerTiles[Math.floor(Math.random() * playerTiles.length)].id;
  else targetId = playable[Math.floor(Math.random() * playable.length)];
  return targetId ? currentGrid[targetId] : undefined;
}
