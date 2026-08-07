import { WebSocket } from "ws";
import { randomUUID } from "node:crypto";
import { clients, alive } from "./state.js";
import { onMessage } from "./onMessage.js";
import { onClose } from "./onClose.js";

export function registerSocketHandlers(ws: WebSocket): void {
  clients.set(ws, { id: randomUUID() });
  alive.set(ws, true);
  ws.on("pong", () => alive.set(ws, true));
  ws.on("message", (raw) => onMessage(ws, raw));
  ws.on("close", () => onClose(ws));
  ws.on("error", () => ws.close());
}
