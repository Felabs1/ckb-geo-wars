export interface ParseOnChainTxOutputsParams {
  txKind: "register" | "conquer";
  userLockHash: string | null;
  userAddress?: string | null;
  sellerLockHash?: string | null;
}
