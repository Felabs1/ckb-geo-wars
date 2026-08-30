import type { BoardState } from "../boardState/index.js";
import type { LockRef } from "../identity/index.js";

/** What "no previous cell" means to the replay — a genesis settlement's
 *  round log is replayed against an empty board, same as settleBoard.ts. */
export function emptyGenesisBoard(protocolLock: LockRef): BoardState {
  return {
    ts: 0,
    seasonId: 0,
    epoch: -1,
    flags: 0,
    accruedProtocol: 0n,
    roundRoot: `0x${"00".repeat(32)}`,
    conquestCount: 0,
    protocolLock,
    tiles: [],
    ledger: [],
  };
}
