import type { MutableRefObject } from "react";
import type { Tile, Bot } from "../../../types";
import { effectiveListedPrice } from "../../../economy";
import { pickBotTargetTile } from "./pickBotTargetTile";

type ExecuteConquestFn = (tile: Tile, buyerId: string, buyerNation: string) => void;

export interface RunBotConquestTickDeps {
  botsRef: MutableRefObject<Bot[]>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  topSuperpowersRef: MutableRefObject<string[]>;
  myNationRef: MutableRefObject<string>;
  seasonProgressRef: MutableRefObject<number>;
  playableRegionIds: string[];
  executeConquest: ExecuteConquestFn;
}

export function runBotConquestTick(deps: RunBotConquestTickDeps): void {
  const bots = deps.botsRef.current;
  if (bots.length === 0 || deps.playableRegionIds.length === 0) return;
  const bot = bots[Math.floor(Math.random() * bots.length)];
  const tile = pickBotTargetTile(bot, deps.gridRef.current, deps.playableRegionIds, deps.topSuperpowersRef.current[0], deps.myNationRef.current);
  if (!tile) return;
  const listed = effectiveListedPrice(tile, deps.seasonProgressRef.current);
  if (listed < 50.0 && tile.ownerNation !== bot.nation) deps.executeConquest(tile, bot.id, bot.nation);
}
