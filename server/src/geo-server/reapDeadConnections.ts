import { WebSocketServer } from "ws";
import { alive } from "./state.js";

/** Closes over wss.clients — the WebSocketServer's own live-socket set, NOT
 *  the module's `clients` Map (that maps sockets to player identity). */
export function reapDeadConnections(wss: WebSocketServer): void {
  for (const ws of wss.clients) {
    if (alive.get(ws) === false) {
      ws.terminate();
      continue;
    }
    alive.set(ws, false);
    ws.ping();
  }
}
