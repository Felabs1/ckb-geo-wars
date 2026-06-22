import type { WalletRef } from "../game/fundFlowTypes";
import { PROTOCOL_TREASURY_LOCK_HASH } from "./config";

export function shortenLockHash(lockHash: string): string {
  const h = lockHash.startsWith("0x") ? lockHash : `0x${lockHash}`;
  if (h.length <= 18) return h;
  return `${h.slice(0, 10)}…${h.slice(-6)}`;
}

export function isSameLock(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

export function walletForLock(
  lockHash: string,
  opts: {
    userLockHash?: string | null;
    userAddress?: string | null;
    fallbackLabel?: string;
  } = {}
): WalletRef {
  const hash = lockHash.startsWith("0x") ? lockHash : `0x${lockHash}`;

  if (isSameLock(hash, PROTOCOL_TREASURY_LOCK_HASH)) {
    return { label: "Protocol Treasury", lockHash: hash };
  }

  if (opts.userLockHash && isSameLock(hash, opts.userLockHash)) {
    return {
      label: "Your JoyID",
      lockHash: hash,
      address: opts.userAddress ?? undefined,
    };
  }

  if (hash === "0x" + "00".repeat(32)) {
    return { label: "Unclaimed (system)", lockHash: hash };
  }

  return {
    label: opts.fallbackLabel ?? shortenLockHash(hash),
    lockHash: hash,
  };
}

export function territoryCellWallet(typeCodeHash: string): WalletRef {
  return {
    label: "Territory cell",
    lockHash: `territory:${typeCodeHash.slice(0, 10)}`,
  };
}

export function networkFeeWallet(): WalletRef {
  return {
    label: "Network (tx fee)",
    lockHash: "network:fee",
  };
}

export function demoGameWallet(label: string, id: string): WalletRef {
  return { label, lockHash: `demo:${id}` };
}
