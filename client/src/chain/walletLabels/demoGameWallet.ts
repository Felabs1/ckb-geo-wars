import type { WalletRef, WalletKind } from "../../game/fundFlowTypes";

export function demoGameWallet(label: string, id: string, kind: WalletKind = "other"): WalletRef {
  return { label, lockHash: `demo:${id}`, kind };
}
