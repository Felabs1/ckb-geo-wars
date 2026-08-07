import { setSettling } from "./state.js";
import { send } from "./send.js";
export function onSettleFailure(ws, err) {
    setSettling(false);
    send(ws, { t: "settleError", reason: err instanceof Error ? err.message : String(err) });
}
