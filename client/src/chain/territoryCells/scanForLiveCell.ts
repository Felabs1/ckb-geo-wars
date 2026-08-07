import { ccc } from "@ckb-ccc/connector-react";
import { Tile } from "../../game/types";
import { ChainTerritorySnapshot } from "./types";
import { chainDebug } from "../debugLog";
import { requireRegisteredSnapshot } from "./requireRegisteredSnapshot";
import { attemptLiveLookup } from "./attemptLiveLookup";

export async function scanForLiveCell(client: ccc.Client, tile: Tile, iso: string, maxAttempts: number): Promise<{ snap: ChainTerritorySnapshot; live: ccc.Cell } | null> {
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    chainDebug.step("Conquer", `live lookup attempt ${attempt + 1}/${maxAttempts}`);
    const snap = await requireRegisteredSnapshot(client, tile, iso);
    const live = await attemptLiveLookup(client, snap, attempt, maxAttempts);
    if (live) return { snap, live };
  }
  return null;
}
