import { ChainConquestBreakdown } from "../chainEconomy";

export interface ConquestResult {
  txHash: string;
  breakdown: ChainConquestBreakdown;
  wasUnclaimed: boolean;
  victimNation: string;
  victimOwnerLockHash: string | null;
  /** Real CKB capacity sent to seller output (0 if unclaimed). */
  sellerPayoutOnChain: bigint;
}

export interface ChainTerritorySnapshot {
  countryIso: string;
  outPoint: { txHash: string; index: number };
  listedPriceShannons: bigint;
  ownerLockHash: string;
  nationId: number;
  isUnclaimed: boolean;
}
