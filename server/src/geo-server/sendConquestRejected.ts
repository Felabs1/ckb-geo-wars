import { WebSocket } from "ws";
import { ClientInfo } from "./types.js";
import { send } from "./send.js";

export function sendConquestRejected(ws: WebSocket, player: ClientInfo, iso: string | undefined, reason: string): void {
  console.log(`[conquer] REJECTED iso=${iso} by=${player.id} reason=${reason}`);
  send(ws, { t: "rejected", iso, reason });
}
