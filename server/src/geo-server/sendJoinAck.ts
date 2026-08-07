import { WebSocket } from "ws";
import { ClientInfo } from "./types.js";
import { clients, nationNames } from "./state.js";
import { send } from "./send.js";
import { boardSnapshot } from "./boardSnapshot.js";
import { broadcast } from "./broadcast.js";

export function sendJoinAck(ws: WebSocket, player: ClientInfo): void {
  console.log(`[join] id=${player.id} nation=${player.nation} nations=${nationNames.length}`);
  send(ws, { t: "welcome", id: player.id });
  send(ws, { t: "board", tiles: boardSnapshot() });
  broadcast({ t: "players", count: clients.size });
}
