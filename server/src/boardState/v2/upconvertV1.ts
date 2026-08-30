import type { LockRef } from "../../identity/index.js";
import type { BoardState, StateTile } from "../types.js";
import { V1BoardState } from "./V1BoardState.js";
import { FLAG_IMPORTED } from "./constants.js";

/**
 * v1 only ever stored a bare lock hash per owner — unrecoverable into a full
 * lock (a hash can't be reversed), so every owned v1 tile becomes unclaimed
 * here rather than carrying a lock this board can't actually reconstruct.
 * Nation and price are informational and carry over unchanged; only the
 * owner (the thing that's genuinely unrecoverable) is dropped, and the drop
 * is logged so the loss is visible, not silent.
 *
 * `flags.IMPORTED` marks the result: the genesis this produces is trusted by
 * construction (it isn't itself derived on-chain), which is why the type
 * script's creation rules waive "every tile starts unclaimed" for it.
 */
export function upconvertV1(v1: V1BoardState, protocolLock: LockRef): BoardState {
  let dropped = 0;
  const tiles: StateTile[] = v1.tiles.map((t) => {
    if (t.ownerLockHash) dropped++;
    return { iso: t.iso, owner: null, nation: t.nation, price: t.price };
  });
  if (dropped > 0) {
    console.warn(`[boardState] v1->v2 migration: dropped ${dropped} unpayable v1 owner(s) to unclaimed (a lock hash cannot be reversed into a lock)`);
  }
  return {
    ts: v1.ts,
    seasonId: 0,
    epoch: 0,
    flags: FLAG_IMPORTED,
    accruedProtocol: 0n,
    roundRoot: `0x${"00".repeat(32)}`,
    conquestCount: 0,
    protocolLock,
    tiles,
    ledger: [],
  };
}
