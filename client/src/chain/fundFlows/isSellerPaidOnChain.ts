export function isSellerPaidOnChain(sellerOnChainShannons: bigint | undefined, wasUnclaimed: boolean, sellerLockHash: string | null): boolean {
  return (sellerOnChainShannons ?? 0n) > 0n && !wasUnclaimed && Boolean(sellerLockHash);
}
