import { WebSocket } from "ws";
import { ClientInfo, ParsedMessage } from "./types.js";
import { resolveConquest } from "./resolveConquest.js";
import { sendConquestRejected } from "./sendConquestRejected.js";
import { broadcastConquest } from "./broadcastConquest.js";

export function handleConquer(ws: WebSocket, player: ClientInfo, msg: ParsedMessage): void {
  const result = resolveConquest(player, msg.iso ?? "", msg.nation ?? player.nation ?? "");
  if (!result.ok) return sendConquestRejected(ws, player, msg.iso, result.reason);
  broadcastConquest(player, msg.iso, result);
}
