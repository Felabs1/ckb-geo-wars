import type { WalletRef } from "../../game/fundFlowTypes";

/** Whether a fund-flow row belongs to the player. Matches on `kind`, never on
 *  the display label — the label is UI copy and must stay free to change. */
export function isUserWallet(wallet: WalletRef): boolean {
  return wallet.kind === "user";
}
