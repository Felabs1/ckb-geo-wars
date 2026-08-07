import { ccc } from "@ckb-ccc/core";
import { StateTile } from "../boardState/index.js";
import { FinalTile } from "./types.js";
import { buildOneStateTile } from "./buildOneStateTile.js";

export async function buildStateTiles(finalTiles: FinalTile[], c: ccc.Client): Promise<StateTile[]> {
  const tiles: StateTile[] = [];
  for (const t of finalTiles) tiles.push(await buildOneStateTile(t, c));
  return tiles;
}
