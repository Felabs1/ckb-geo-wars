import type { ChainConquestBreakdown } from "../../../../chain/chainEconomy";

export interface RecordChainConquestParams {
  tileName: string;
  tileId: string;
  breakdown: ChainConquestBreakdown;
  wasUnclaimed: boolean;
  victimNation: string;
  buyerLockHash: string;
  buyerAddress?: string | null;
  victimOwnerLockHash: string | null;
  sellerPayoutOnChain?: bigint;
}
