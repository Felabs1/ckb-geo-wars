import type { Tile } from "../../game/types";

/** Eligibility is mode-independent — a fresh, pledged, unowned tile can
 *  always be targeted. Whether the player can actually pay for it (live
 *  Fiber session vs. sandbox wallet) is computeCanAfford's job, not this
 *  one — conflating the two here is what silently blocked every sandbox
 *  conquest outside the 7 chain-synced tiles before this fix. */
export function computeCanConquer(tile: Tile | null, hasPledged: boolean, alreadyOwned: boolean): boolean {
  return Boolean(tile && hasPledged && !alreadyOwned);
}
