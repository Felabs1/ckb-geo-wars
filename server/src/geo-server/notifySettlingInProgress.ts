import { WebSocket } from "ws";
import { send } from "./send.js";

export function notifySettlingInProgress(ws: WebSocket): void {
  send(ws, { t: "settleInfo", message: "settlement already in progress…" });
}
