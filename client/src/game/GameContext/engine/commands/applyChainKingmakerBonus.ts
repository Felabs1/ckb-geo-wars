import type { Dispatch, SetStateAction } from "react";

type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function applyChainKingmakerBonus(victimNation: string, kingmakerBonus: number, setWallet: Dispatch<SetStateAction<number>>, logTx: LogTxFn, showToast: ShowToastFn): void {
  if (kingmakerBonus <= 0) return;
  setWallet((w) => w + kingmakerBonus);
  logTx(`[KINGMAKER] ${victimNation} dropped from Top 3! +${kingmakerBonus.toFixed(4)} CKB`, "text-red-400 font-bold");
  showToast(`Kingmaker bonus: +${kingmakerBonus.toFixed(4)} CKB`, "success");
}
