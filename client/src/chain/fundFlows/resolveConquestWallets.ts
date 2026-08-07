import type { WalletRef } from "../../game/fundFlowTypes";
import { walletForLock } from "../walletLabels";
import { PROTOCOL_TREASURY_LOCK_HASH } from "../config";

export interface ConquestWallets {
  buyer: WalletRef;
  protocol: WalletRef;
}

export function resolveConquestWallets(buyerLockHash: string, buyerAddress?: string | null): ConquestWallets {
  const ctx = { userLockHash: buyerLockHash, userAddress: buyerAddress };
  return { buyer: walletForLock(buyerLockHash, ctx), protocol: walletForLock(PROTOCOL_TREASURY_LOCK_HASH, ctx) };
}
