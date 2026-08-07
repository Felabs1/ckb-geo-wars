import type { Tile } from "../../../types";
import type { GameSocket } from "../../../../net/gameSocket";
import { fikey, createInvoice } from "../../../../fikey/session";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export async function conquerViaLiveSession(tile: Tile, nation: string, socket: GameSocket, cost: number, showToast: ShowToastFn): Promise<void> {
  try {
    const invoice = await createInvoice(cost, `geo-wars conquer ${tile.id}`);
    const res = await fikey.pay({ invoice, amountCkb: cost });
    if (!res.ok) throw new Error(res.error ?? "payment failed");
    socket.conquer(tile.id, nation);
  } catch (err) {
    showToast(err instanceof Error ? err.message : "Conquest payment failed", "error");
  }
}
