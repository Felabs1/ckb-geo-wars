import type { WalletRef } from "../../game/fundFlowTypes";

export function demoGameWallet(label: string, id: string): WalletRef {
  return { label, lockHash: `demo:${id}` };
}
