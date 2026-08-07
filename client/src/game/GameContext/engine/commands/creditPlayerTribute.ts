import type { Dispatch, SetStateAction } from "react";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function creditPlayerTribute(playerCredit: number, setWallet: Dispatch<SetStateAction<number>>, setTotalYield: Dispatch<SetStateAction<number>>, showToast: ShowToastFn): void {
  if (playerCredit <= 0) return;
  setWallet((w) => w + playerCredit);
  setTotalYield((y) => y + playerCredit);
  if (Math.random() > 0.6) showToast(`Tribute share: +$${playerCredit.toFixed(4)}`, "success");
}
