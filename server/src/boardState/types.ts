import { ccc } from "@ckb-ccc/core";
import type { LockRef } from "../identity/index.js";

/** One territory's settled state — the owner is a full lock (v2), not a bare
 *  hash (v1), so a payout can be built directly with no transaction scanning. */
export interface StateTile {
  iso: string;
  /** null when unclaimed, or when migrated from a v1 board whose owner was
   *  only ever a hash (unrecoverable — see identity/resolveLock.ts). */
  owner: LockRef | null;
  nation: string;
  /** Price in shannons. */
  price: bigint;
}

/** One owner's accrued, not-yet-swept shannons — see replay/creditBalance.ts.
 *  An owner can appear here with no tile at all (they sold, or only ever
 *  earned tribute), so this is not derivable from `tiles` alone. */
export interface LedgerEntry {
  lock: LockRef;
  balance: bigint;
}

export interface BoardState {
  ts: number;
  seasonId: number;
  /** Settlement counter; the next settlement of this cell must be epoch+1. */
  epoch: number;
  flags: number;
  /** Shannons owed to the protocol, not yet swept. */
  accruedProtocol: bigint;
  /** blake2b256 of the round log this settlement declares. */
  roundRoot: string;
  /** Entries in this settlement's round log. */
  conquestCount: number;
  protocolLock: LockRef;
  tiles: StateTile[];
  ledger: LedgerEntry[];
}

export interface FoundStateCell {
  outPoint: ccc.OutPoint;
  capacity: bigint;
  /** The cell's own lock — settlement needs it to know whether this is a
   *  legacy AlwaysSuccess cell (extra cell dep) or an already-migrated one. */
  lock: ccc.Script;
  /** The Type ID script, or null for a pre-migration cell. */
  type: ccc.Script | null;
  state: BoardState;
}
