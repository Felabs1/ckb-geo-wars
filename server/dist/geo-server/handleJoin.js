import { applyJoinFields } from "./applyJoinFields.js";
import { sendJoinAck } from "./sendJoinAck.js";
export function handleJoin(ws, player, msg) {
    applyJoinFields(player, msg);
    sendJoinAck(ws, player);
}
