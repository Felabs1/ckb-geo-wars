import type { WalletRef } from "../../game/fundFlowTypes";

export function networkFeeWallet(): WalletRef {
  return { label: "Network (tx fee)", lockHash: "network:fee" };
}
