import type { Tile } from "../../../types";
import type { GameSocket } from "../../../../net/gameSocket";
import { payQuote } from "./payQuote";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

/**
 * Quote, pay, conquer — in that order. The price and invoice come from the
 * server's quote, not a client-side estimate: `getConquestCost` can drift
 * from the board's true state (a race, a stale snapshot), but the quote
 * can't, because the server mints it from its own authoritative price at
 * the moment of asking.
 */
export async function conquerViaLiveSession(tile: Tile, nation: string, socket: GameSocket, showToast: ShowToastFn): Promise<void> {
  try {
    const quote = await socket.requestQuote(tile.id, nation);
    await payQuote(quote);
    socket.conquer(tile.id, nation, quote.paymentHash);
  } catch (err) {
    showToast(err instanceof Error ? err.message : "Conquest payment failed", "error");
  }
}
