import { ccc } from "@ckb-ccc/connector-react";
import type { Tile } from "../../game/types";
import { computePricing } from "./computePricing";
import { computeAffordability } from "./computeAffordability";

export interface TacticalDerivedParams {
  tile: Tile | null; signer: ccc.Signer | undefined; ckbBalance: bigint | null; wallet: number;
  hasPledged: boolean; isSimulating: boolean; liveSessionActive: boolean; chainPending: boolean;
  seasonProgress: number; getListedPrice: (tile: Tile) => number; getConquestCost: (tile: Tile) => number;
}

/** Bundles the "wall of derived booleans" the original component computed inline. */
export function computeTacticalDerived(p: TacticalDerivedParams) {
  const pricing = computePricing(p.tile, p.isSimulating, p.getListedPrice, p.getConquestCost);
  const affordability = computeAffordability({ ...p, ...pricing });
  return { ...pricing, ...affordability };
}
