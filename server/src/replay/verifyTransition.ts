import type { BoardState } from "../boardState/index.js";
import { RoundEntry } from "./RoundEntry.js";
import { ReplayState } from "./ReplayState.js";
import { replayRound } from "./replayRound.js";
import { buildLedger } from "./buildLedger.js";
import { diffTiles } from "./diffTiles.js";
import { diffLedgers } from "./diffLedgers.js";
import { VerifyResult } from "./VerifyResult.js";
import { lockHashKey } from "../economy/index.js";

/**
 * Replays `entries` from `previous` and checks the result matches `claimed`
 * exactly — accrued protocol, owner balances, tiles. This is the same check
 * a later Rust verifier makes in the VM; running it here first is what
 * surfaces a disagreement before the chain does (see the plan's item 19).
 */
export function verifyTransition(
  previous: BoardState,
  entries: RoundEntry[],
  claimed: BoardState,
  seasonStartTs: number,
  seasonDurationMs: number
): VerifyResult {
  const initial: ReplayState = {
    tiles: previous.tiles,
    balances: new Map(previous.ledger.map((e) => [lockHashKey(e.lock), e])),
    accruedProtocol: previous.accruedProtocol,
  };
  const replayed = replayRound(initial, entries, seasonStartTs, seasonDurationMs);

  if (replayed.accruedProtocol !== claimed.accruedProtocol) {
    return { ok: false, reason: `accruedProtocol mismatch: replayed ${replayed.accruedProtocol}, claimed ${claimed.accruedProtocol}` };
  }
  const ledgerDiff = diffLedgers(buildLedger(replayed.tiles, replayed.balances), claimed.ledger);
  if (ledgerDiff) return { ok: false, reason: ledgerDiff };
  const tilesDiff = diffTiles(replayed.tiles, claimed.tiles);
  if (tilesDiff) return { ok: false, reason: tilesDiff };
  return { ok: true };
}
