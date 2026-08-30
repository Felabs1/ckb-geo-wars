import { RoundEntry } from "./RoundEntry.js";
import { ReplayState } from "./ReplayState.js";
import { chargeConquest } from "./chargeConquest.js";
import { computeHotspots } from "./computeHotspots.js";
import { distributeTribute } from "./distributeTribute.js";
import { applyKingmaker } from "./applyKingmaker.js";

/**
 * Bounded exception (see refactor plan): one conquest's full economic
 * effect, genuinely sequential — charge against the tile's OLD state, flip
 * it, then score hotspots against the NEW state (kingmaker detection needs
 * both "before" and "after"). Splitting this further would obscure that
 * ordering, not clarify it; each sub-step is already its own file.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function applyRoundEntry(state: ReplayState, entry: RoundEntry, seasonStartTs: number, seasonDurationMs: number): void {
  const idx = state.tiles.findIndex((t) => t.iso === entry.iso);
  if (idx === -1) throw new Error(`replay: unknown tile ${entry.iso}`);

  const hotspotsBefore = computeHotspots(state);
  const { payment, tribute } = chargeConquest(state, state.tiles[idx], entry, seasonStartTs, seasonDurationMs);
  state.tiles[idx] = { ...state.tiles[idx], owner: entry.buyerLock, nation: entry.nation, price: payment };

  const hotspotsAfter = computeHotspots(state);
  distributeTribute(state, tribute, hotspotsAfter);

  const enteredHotspots = !hotspotsBefore.includes(entry.nation) && hotspotsAfter.includes(entry.nation);
  if (entry.buyerLock && enteredHotspots) applyKingmaker(state, entry.buyerLock, payment);
}
