import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { MIN_CELL_CAPACITY } from "../config";
import { walletForLock } from "../walletLabels";
import { buildTerritoryRefs } from "./buildTerritoryRefs";
import { transfer } from "./transfer";
import { pushSellerLiquidationPreview } from "./pushSellerLiquidationPreview";

export interface BuildConquerPreviewParams {
  buyerLockHash: string;
  buyerAddress?: string | null;
  sellerLockHash: string | null;
  wasUnclaimed: boolean;
  listedShannons: bigint;
}

export function buildConquerPreviewOnChain(params: BuildConquerPreviewParams): FundFlowTransfer[] {
  const { territory, recycledTerritory } = buildTerritoryRefs();
  const buyer = walletForLock(params.buyerLockHash, { userLockHash: params.buyerLockHash, userAddress: params.buyerAddress });
  const flows: FundFlowTransfer[] = [
    transfer(recycledTerritory, territory, MIN_CELL_CAPACITY, "on-chain", "Recycled in tx — not a new 61 CKB deposit from your JoyID"),
  ];
  pushSellerLiquidationPreview(flows, buyer, params);
  return flows;
}
