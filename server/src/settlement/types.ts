/** One territory's final live-game state (input to settlement). */
export interface FinalTile {
  iso: string;
  /** Winner's CKB address (the Fikey owner address), or "" if unclaimed. */
  ownerAddress: string;
  ownerNation: string;
  /** Price in game CKB units (float), converted to shannons on-chain. */
  price: number;
}

export interface SettlementResult {
  txHash: string;
  tiles: number;
  /** True when this settlement created the state cell for the first time. */
  created: boolean;
}
