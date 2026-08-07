import type { WalletRef } from "../../game/fundFlowTypes";
import { PROTOCOL_TREASURY_LOCK_HASH } from "../config";
import { isSameLock } from "./isSameLock";

export interface WalletForLockOptions {
  userLockHash?: string | null;
  userAddress?: string | null;
  fallbackLabel?: string;
}

const UNCLAIMED_LOCK_HASH = "0x" + "00".repeat(32);

/** Recognized system wallets (protocol treasury, the connected user, unclaimed). */
export function resolveKnownWallet(hash: string, opts: WalletForLockOptions): WalletRef | null {
  if (isSameLock(hash, PROTOCOL_TREASURY_LOCK_HASH)) return { label: "Protocol Treasury", lockHash: hash };
  if (opts.userLockHash && isSameLock(hash, opts.userLockHash)) {
    return { label: "Your JoyID", lockHash: hash, address: opts.userAddress ?? undefined };
  }
  if (hash === UNCLAIMED_LOCK_HASH) return { label: "Unclaimed (system)", lockHash: hash };
  return null;
}
