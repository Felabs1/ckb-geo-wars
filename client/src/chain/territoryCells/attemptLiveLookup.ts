import { ccc } from "@ckb-ccc/connector-react";
import { ChainTerritorySnapshot } from "./types";
import { chainDebug } from "../debugLog";
import { sleep } from "./sleep";

export async function attemptLiveLookup(client: ccc.Client, snap: ChainTerritorySnapshot, attempt: number, maxAttempts: number): Promise<ccc.Cell | null> {
  const live = await client.getCellLive(snap.outPoint, true, true);
  if (live) {
    chainDebug.step("Conquer", "live cell found", { outPoint: snap.outPoint, listedPriceShannons: snap.listedPriceShannons, isUnclaimed: snap.isUnclaimed });
    return live;
  }
  chainDebug.warn("Conquer", "getCellLive returned null — indexer lag?", { attempt: attempt + 1, outPoint: snap.outPoint });
  if (attempt < maxAttempts - 1) await sleep(2000);
  return null;
}
