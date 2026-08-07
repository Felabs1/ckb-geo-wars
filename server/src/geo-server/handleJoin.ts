import { WebSocket } from "ws";
import { ClientInfo, ParsedMessage } from "./types.js";
import { applyJoinFields } from "./applyJoinFields.js";
import { sendJoinAck } from "./sendJoinAck.js";

export function handleJoin(ws: WebSocket, player: ClientInfo, msg: ParsedMessage): void {
  applyJoinFields(player, msg);
  sendJoinAck(ws, player);
}
