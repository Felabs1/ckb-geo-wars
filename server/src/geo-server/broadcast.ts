import { WebSocket } from "ws";
import { clients } from "./state.js";

export function broadcast(msg: Record<string, unknown>): void {
  const data = JSON.stringify(msg);
  for (const ws of clients.keys()) {
    if (ws.readyState === WebSocket.OPEN) ws.send(data);
  }
}
