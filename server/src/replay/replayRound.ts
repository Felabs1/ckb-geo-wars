import { RoundEntry } from "./RoundEntry.js";
import { ReplayState } from "./ReplayState.js";
import { applyRoundEntry } from "./applyRoundEntry.js";

/** Pure — never mutates `initial`, so the same starting state can be
 *  replayed against different logs (e.g. by the verifier, repeatedly). */
export function replayRound(initial: ReplayState, entries: RoundEntry[], seasonStartTs: number, seasonDurationMs: number): ReplayState {
  const state: ReplayState = {
    tiles: initial.tiles.map((t) => ({ ...t })),
    balances: new Map(initial.balances),
    accruedProtocol: initial.accruedProtocol,
  };
  for (const entry of entries) applyRoundEntry(state, entry, seasonStartTs, seasonDurationMs);
  return state;
}
