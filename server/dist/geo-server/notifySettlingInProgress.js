import { send } from "./send.js";
export function notifySettlingInProgress(ws) {
    send(ws, { t: "settleInfo", message: "settlement already in progress…" });
}
