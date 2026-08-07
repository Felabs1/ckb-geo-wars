/** Wallet spent on a tx, or null if we can't prove a decrease (missing snapshot). */
export function computeNetFromWallet(balanceBefore: bigint | null, balanceAfter: bigint | null): bigint | null {
  if (balanceBefore == null || balanceAfter == null) return null;
  return balanceBefore > balanceAfter ? balanceBefore - balanceAfter : null;
}
