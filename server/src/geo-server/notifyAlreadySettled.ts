import { WebSocket } from "ws";
import { explorerUrl } from "../settlement/index.js";
import { settlement } from "./state.js";
import { send } from "./send.js";

export function notifyAlreadySettled(ws: WebSocket): void {
  if (!settlement) return;
  send(ws, { t: "settled", txHash: settlement.txHash, url: explorerUrl(settlement.txHash) });
}
