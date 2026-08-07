import type { Tile } from "../../../types";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type ExecuteConquestFn = (tile: Tile, buyerId: string, buyerNation: string) => void;

export function conquerViaDemoEconomy(tile: Tile, wallet: number, cost: number, myNation: string, executeConquest: ExecuteConquestFn, showToast: ShowToastFn): void {
  if (wallet < cost) { showToast("Insufficient balance", "error"); return; }
  executeConquest(tile, "You", myNation);
}
