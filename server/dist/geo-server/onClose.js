import { clients } from "./state.js";
import { broadcast } from "./broadcast.js";
export function onClose(ws) {
    clients.delete(ws);
    broadcast({ t: "players", count: clients.size });
}
