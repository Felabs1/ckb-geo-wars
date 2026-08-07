import type { WalletRef } from "../../game/fundFlowTypes";
import { shortenLockHash } from "./shortenLockHash";
import { resolveKnownWallet, WalletForLockOptions } from "./resolveKnownWallet";

export function walletForLock(lockHash: string, opts: WalletForLockOptions = {}): WalletRef {
  const hash = lockHash.startsWith("0x") ? lockHash : `0x${lockHash}`;
  const known = resolveKnownWallet(hash, opts);
  if (known) return known;
  return { label: opts.fallbackLabel ?? shortenLockHash(hash), lockHash: hash };
}
