import type { Tile } from "../../../types";
import type { ChainTerritorySnapshot } from "../../../../chain";
import { createFundFlowRecord, sellerOnChainPayoutCapacity } from "../../../../chain";
import { shannonsToGameUnits } from "../../../../chain/chainEconomy";

export function buildLiquidationFundFlow(tile: Tile, snap: ChainTerritorySnapshot, userLockHash: string, listedShannons: bigint) {
  const payoutShannons = sellerOnChainPayoutCapacity(listedShannons);
  return createFundFlowRecord({
    title: `Liquidated · ${tile.name}`,
    transfers: [{ from: { label: "Conqueror JoyID", lockHash: snap.ownerLockHash }, to: { label: "Your JoyID", lockHash: userLockHash }, amountShannons: payoutShannons, amountGame: shannonsToGameUnits(payoutShannons), kind: "on-chain", note: "Real CKB sent in the conquer tx — check your JoyID balance" }],
  });
}
