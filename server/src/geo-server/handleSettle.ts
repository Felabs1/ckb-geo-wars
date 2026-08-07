import { WebSocket } from "ws";
import { settleBoard, settlementConfigured } from "../settlement/index.js";
import { settlement, settling, setSettling } from "./state.js";
import { finalTiles } from "./finalTiles.js";
import { notifyAlreadySettled } from "./notifyAlreadySettled.js";
import { notifySettlementNotConfigured } from "./notifySettlementNotConfigured.js";
import { notifySettlingInProgress } from "./notifySettlingInProgress.js";
import { logSettleStart } from "./logSettleStart.js";
import { broadcast } from "./broadcast.js";
import { onSettleSuccess } from "./onSettleSuccess.js";
import { onSettleFailure } from "./onSettleFailure.js";

export function handleSettle(ws: WebSocket): void {
  if (settlement) return notifyAlreadySettled(ws);
  if (!settlementConfigured()) return notifySettlementNotConfigured(ws);
  if (settling) return notifySettlingInProgress(ws);
  setSettling(true);
  const tiles = finalTiles();
  logSettleStart(tiles);
  broadcast({ t: "settleInfo", message: "settling the board on CKB…" });
  void settleBoard(tiles).then(onSettleSuccess).catch((e: unknown) => onSettleFailure(ws, e));
}
