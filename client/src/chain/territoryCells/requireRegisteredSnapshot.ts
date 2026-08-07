import { ccc } from "@ckb-ccc/connector-react";
import { Tile } from "../../game/types";
import { ChainTerritorySnapshot } from "./types";
import { chainDebug } from "../debugLog";
import { fetchLiveTerritoryByIso } from "./fetchLiveTerritoryByIso";

export async function requireRegisteredSnapshot(client: ccc.Client, tile: Tile, iso: string): Promise<ChainTerritorySnapshot> {
  const snap = await fetchLiveTerritoryByIso(client, iso);
  if (snap) return snap;
  chainDebug.error("Conquer", "territory not registered on chain", undefined, { tileId: tile.id, iso });
  throw new Error(`${tile.name} is not registered on chain — register it first`);
}
