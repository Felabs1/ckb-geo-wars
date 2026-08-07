import { send } from "./send.js";
export function sendConquestRejected(ws, player, iso, reason) {
    console.log(`[conquer] REJECTED iso=${iso} by=${player.id} reason=${reason}`);
    send(ws, { t: "rejected", iso, reason });
}
