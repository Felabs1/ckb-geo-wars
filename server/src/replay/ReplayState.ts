import type { StateTile, LedgerEntry } from "../boardState/index.js";

/** Mutated in place through one replay pass. `balances` is keyed by lock hash
 *  (LockRef objects aren't reference-equal across decodes, so grouping by
 *  value needs a hash key — see lockHashKey.ts) but keeps the full LockRef
 *  alongside each balance, since board state v2 needs the full lock to
 *  encode the owner ledger, not just its hash. */
export interface ReplayState {
  tiles: StateTile[];
  balances: Map<string, LedgerEntry>;
  accruedProtocol: bigint;
}
