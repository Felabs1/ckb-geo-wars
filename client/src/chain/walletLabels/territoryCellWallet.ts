import type { WalletRef } from "../../game/fundFlowTypes";

export function territoryCellWallet(typeCodeHash: string): WalletRef {
  return {
    label: "Territory cell",
    lockHash: `territory:${typeCodeHash.slice(0, 10)}`,
  };
}
