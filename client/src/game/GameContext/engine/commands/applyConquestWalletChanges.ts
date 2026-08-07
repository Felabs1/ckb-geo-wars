import type { Dispatch, SetStateAction } from "react";
import type { ConquestBreakdown } from "../../../economy";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function applyConquestWalletChanges(buyerId: string, oldOwnerId: string, breakdown: ConquestBreakdown, setWallet: Dispatch<SetStateAction<number>>, showToast: ShowToastFn): void {
  if (buyerId === "You") setWallet((w) => w - breakdown.payment);
  if (oldOwnerId === "You") {
    setWallet((w) => w + breakdown.sellerPayout);
    showToast(`Liquidated! +$${breakdown.sellerPayout.toFixed(3)} (P $${breakdown.principal.toFixed(3)} + profit $${breakdown.profit.toFixed(3)} − fees)`, "warning");
  }
}
