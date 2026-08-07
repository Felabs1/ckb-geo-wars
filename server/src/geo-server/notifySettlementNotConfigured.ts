import { WebSocket } from "ws";
import { send } from "./send.js";

export function notifySettlementNotConfigured(ws: WebSocket): void {
  send(ws, {
    t: "settleError",
    reason: "settlement key not configured on the server (set GEO_SETTLE_KEY_FILE to a funded testnet key)",
  });
}
