import { ReplayState } from "./ReplayState.js";
import { creditBalance } from "./creditBalance.js";
import { tributeSplit, ownersEligibleFor, ownerShares } from "../economy/index.js";

/** `hotspots` must already reflect the tile's NEW state — see applyRoundEntry.ts. */
export function distributeTribute(state: ReplayState, tribute: bigint, hotspots: string[]): void {
  const { perHotspot, toProtocol } = tributeSplit(tribute, hotspots.length);
  state.accruedProtocol += toProtocol;
  for (const nation of hotspots) {
    const eligible = ownersEligibleFor(state.tiles, nation);
    const { shares, toProtocol: leftover } = ownerShares(perHotspot, eligible);
    state.accruedProtocol += leftover;
    for (const s of shares) creditBalance(state, s.lock, s.amount);
  }
}
