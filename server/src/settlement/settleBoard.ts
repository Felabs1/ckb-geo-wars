import { ccc } from "@ckb-ccc/core";
import { encodeBoardState, findStateCell, getStateLock } from "../boardState/index.js";
import { FinalTile, SettlementResult } from "./types.js";
import { SETTLE_KEY } from "./settleKey.js";
import { client } from "./client.js";
import { buildStateTiles } from "./buildStateTiles.js";
import { computeNeededCapacity } from "./computeNeededCapacity.js";
import { buildSettleTx } from "./buildSettleTx.js";

/**
 * Bounded exception (see refactor plan): orchestrates settlement in strict
 * required order. `findStateCell` MUST be called exactly once — its result
 * (`previous`) is reused for both the tx's inputs (inside buildSettleTx) and
 * the `created` flag below; a second call could race and desync the two.
 */
export async function settleBoard(finalTiles: FinalTile[]): Promise<SettlementResult> {
  if (!SETTLE_KEY) {
    throw new Error("settlement key not configured (set GEO_SETTLE_KEY_FILE to a funded testnet key)");
  }
  const c = client();
  const signer = new ccc.SignerCkbPrivateKey(c, SETTLE_KEY);
  const lock = await getStateLock(c);

  const tiles = await buildStateTiles(finalTiles, c);
  const data = encodeBoardState({ ts: Date.now(), tiles });

  const previous = await findStateCell(c);
  const capacity = computeNeededCapacity(lock, data.length);
  const txHash = await buildSettleTx(c, signer, lock, data, previous, capacity);

  return { txHash, tiles: tiles.length, created: !previous };
}
