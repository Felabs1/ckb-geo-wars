import { WebSocket } from "ws";
import { ClientInfo, ParsedMessage } from "./types.js";
import { applyJoinFields } from "./applyJoinFields.js";
import { sendJoinAck } from "./sendJoinAck.js";

export async function handleJoin(ws: WebSocket, player: ClientInfo, msg: ParsedMessage): Promise<void> {
  await applyJoinFields(player, msg);
  sendJoinAck(ws, player);
}
