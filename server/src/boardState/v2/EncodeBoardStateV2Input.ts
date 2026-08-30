import type { LockRef } from "../../identity/index.js";
import type { StateTile, LedgerEntry } from "../types.js";

export interface EncodeBoardStateV2Input {
  ts: number;
  seasonId: number;
  /** Caller supplies previous.epoch + 1 (0 for a fresh genesis) — see settleBoard.ts. */
  epoch: number;
  flags: number;
  /** Fixed at genesis, unchanged on every later settlement. */
  protocolLock: LockRef;
  tiles: StateTile[];
  /** Every distinct owner with a nonzero balance, and every distinct tile
   *  owner (even at zero) — build with replay/buildLedger.ts, which merges
   *  both defensively so a tile owner is never missing from the ledger. */
  ledger: LedgerEntry[];
  /** Shannons owed to the protocol, not yet swept — from the same replay
   *  that produced `tiles` and `ledger`. */
  accruedProtocol: bigint;
  /** The encoded round log this settlement declares (may be empty), and how
   *  many entries it holds. */
  roundLogBytes: Uint8Array;
  conquestCount: number;
}
