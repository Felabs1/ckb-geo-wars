import type { Tile } from "../../game/types";
import { computeCanAfford } from "./computeCanAfford";
import { computeCanConquer } from "./computeCanConquer";
import { computeIsDiscounted } from "./computeIsDiscounted";

export interface AffordabilityParams {
  tile: Tile | null; wallet: number; hasPledged: boolean; liveSessionActive: boolean;
  chainPending: boolean; seasonProgress: number; conquestCost: number;
}

export function computeAffordability(p: AffordabilityParams) {
  const alreadyOwned = p.tile?.ownerId === "You";
  const canAfford = computeCanAfford(p.liveSessionActive, p.wallet, p.conquestCost);
  const canConquer = computeCanConquer(p.tile, p.hasPledged, alreadyOwned);
  const canExecute = canConquer && canAfford && !p.chainPending;
  const isDiscounted = computeIsDiscounted(p.tile, p.seasonProgress);
  return { alreadyOwned, canAfford, canConquer, canExecute, isDiscounted };
}
