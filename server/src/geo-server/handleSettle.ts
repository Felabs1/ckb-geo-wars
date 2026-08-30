import { WebSocket } from "ws";
import { settleBoard, settlementConfigured } from "../settlement/index.js";
import { settlement, settling, setSettling } from "./state.js";
import { takeRoundLog } from "./roundLog/index.js";
import { notifyAlreadySettled } from "./notifyAlreadySettled.js";
import { notifySettlementNotConfigured } from "./notifySettlementNotConfigured.js";
import { notifySettlingInProgress } from "./notifySettlingInProgress.js";
import { logSettleStart } from "./logSettleStart.js";
import { broadcast } from "./broadcast.js";
import { onSettleSuccess } from "./onSettleSuccess.js";
import { onSettleFailure } from "./onSettleFailure.js";

/**
 * `takeRoundLog()` runs before `setSettling(true)` — a throw here (however
 * unlikely today) must never latch the flag with nothing left to reset it;
 * only settleBoard()'s own promise chain is covered by onSettleSuccess /
 * onSettleFailure resetting it. It's a snapshot, not a drain — the log only
 * clears on confirmed success (see onSettleSuccess.ts), so a failed attempt
 * doesn't lose it.
 */
export function handleSettle(ws: WebSocket): void {
  if (settlement) return notifyAlreadySettled(ws);
  if (!settlementConfigured()) return notifySettlementNotConfigured(ws);
  if (settling) return notifySettlingInProgress(ws);

  const entries = takeRoundLog();
  logSettleStart(entries);

  setSettling(true);
  broadcast({ t: "settleInfo", message: "settling the board on CKB…" });
  void settleBoard(entries).then(onSettleSuccess).catch((e: unknown) => onSettleFailure(ws, e));
}
