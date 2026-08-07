import { ccc } from "@ckb-ccc/connector-react";
import type { Tile } from "../../game/types";
import { computeCanAfford } from "./computeCanAfford";
import { computeCanConquer } from "./computeCanConquer";
import { computeCanRegister } from "./computeCanRegister";
import { computeIsDiscounted } from "./computeIsDiscounted";

export interface AffordabilityParams {
  tile: Tile | null; signer: ccc.Signer | undefined; ckbBalance: bigint | null; wallet: number;
  hasPledged: boolean; isSimulating: boolean; liveSessionActive: boolean; chainPending: boolean;
  seasonProgress: number; isOnChain: boolean; useChain: boolean; conquestCost: number | bigint;
}

export function computeAffordability(p: AffordabilityParams) {
  const alreadyOwned = p.tile?.ownerId === "You";
  const canAfford = computeCanAfford(p.liveSessionActive, p.useChain, p.ckbBalance, p.wallet, p.conquestCost);
  const canConquer = computeCanConquer(p.tile, p.hasPledged, alreadyOwned, p.isOnChain, p.liveSessionActive);
  const canRegister = computeCanRegister(p.tile, p.hasPledged, p.isSimulating, p.isOnChain, p.signer);
  const canExecute = canConquer && canAfford && !p.chainPending;
  const isDiscounted = computeIsDiscounted(p.useChain, p.tile, p.seasonProgress);
  return { alreadyOwned, canAfford, canConquer, canRegister, canExecute, isDiscounted };
}
