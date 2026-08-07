import { SettlementResult, explorerUrl } from "../settlement/index.js";
import { setSettlement, setSettling } from "./state.js";
import { broadcast } from "./broadcast.js";

export function onSettleSuccess(result: SettlementResult): void {
  setSettling(false);
  console.log(`[settle] OK tx=${result.txHash} tiles=${result.tiles} created=${result.created}`);
  setSettlement({ txHash: result.txHash });
  broadcast({ t: "settled", txHash: result.txHash, url: explorerUrl(result.txHash), settled: result.tiles, skipped: 0 });
}
