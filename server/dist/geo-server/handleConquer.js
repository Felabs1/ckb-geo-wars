import { resolveConquest } from "./resolveConquest.js";
import { sendConquestRejected } from "./sendConquestRejected.js";
import { broadcastConquest } from "./broadcastConquest.js";
export function handleConquer(ws, player, msg) {
    const result = resolveConquest(player, msg.iso ?? "", msg.nation ?? player.nation ?? "");
    if (!result.ok)
        return sendConquestRejected(ws, player, msg.iso, result.reason);
    broadcastConquest(player, msg.iso, result);
}
