import { WebSocket } from "ws";
import { clients } from "./state.js";
import { parseMessage } from "./parseMessage.js";
import { handleJoin } from "./handleJoin.js";
import { handleConquer } from "./handleConquer.js";
import { handleSettle } from "./handleSettle.js";

export function onMessage(ws: WebSocket, raw: unknown): void {
  const msg = parseMessage(raw);
  const player = clients.get(ws);
  if (!msg || !player) return;
  switch (msg.t) {
    case "join": return handleJoin(ws, player, msg);
    case "conquer": return handleConquer(ws, player, msg);
    case "settle": return handleSettle(ws);
  }
}
