export const BASE_PRICE = 0.05;
export const MULTIPLIER = 1.2;

export type OwnerId = "You" | "System" | string;

export interface Nation {
  id: string;
  color: string;
  flag: string;
}

export interface ChainCellRef {
  outPoint: { txHash: string; index: number };
  listedPriceShannons: bigint;
  ownerLockHash: string;
}

export interface Tile {
  id: string;
  name: string;
  ownerId: OwnerId;
  ownerNation: string;
  color: string;
  price: number;
  /** Set when this map country has a live Geo-Wars cell on testnet. */
  chain?: ChainCellRef;
}

export interface Bot {
  id: string;
  nation: string;
}

export interface Citizen {
  id: string;
  label: string;
  pledgedNation: string;
}

export interface CitizenYieldRow {
  citizenId: string;
  label: string;
  pledgedNation: string;
  empire: number;
  sharePct: number;
  lifetimeYield: number;
  isPlayer: boolean;
}

export interface LastTributeEvent {
  nation: string;
  totalPool: number;
  buyerNation: string;
  shares: TributeShare[];
  unallocated: number;
}

export interface ConquestTxBreakdown {
  tileName: string;
  listedPrice: number;
  payment: number;
  principal: number;
  profit: number;
  protocolFee: number;
  tributePool: number;
  sellerPayout: number;
  kingmakerBonus: number;
  hotspotsUsed: string[];
}

export interface TributeShare {
  citizenId: string;
  label: string;
  amount: number;
  sharePct: number;
  empire: number;
}

export interface TxLogEntry {
  id: string;
  message: string;
  colorClass: string;
}

export type ToastType = "info" | "success" | "warning" | "error";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

export interface SuperpowerScore {
  nation: string;
  score: number;
}

export interface GridInitPayload {
  tiles: Record<string, Tile>;
  nations: Record<string, Nation>;
  playableRegionIds: string[];
}
