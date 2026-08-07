import type { Tile } from "../../../types";
import type { ChainTerritorySnapshot } from "../../../../chain";
import { chainDebug } from "../../../../chain";
import { listedBeforeConquest } from "../../../../chain/chainEconomy";
import { buildLiquidationFundFlow } from "./buildLiquidationFundFlow";

type RecordFundFlowFn = (record: ReturnType<typeof buildLiquidationFundFlow>) => void;
type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export interface LiquidationDeps {
  recordFundFlow: RecordFundFlowFn;
  logTx: LogTxFn;
  showToast: ShowToastFn;
}

export function detectAndRecordLiquidation(tile: Tile, prevTile: Tile | undefined, snap: ChainTerritorySnapshot, userLockHash: string | null, isPlayerOwner: boolean, deps: LiquidationDeps): void {
  if (!(userLockHash && prevTile?.ownerId === "You" && !isPlayerOwner && !snap.isUnclaimed)) return;
  const listed = listedBeforeConquest(snap.listedPriceShannons);
  chainDebug.step("Grid", `liquidation detected — ${tile.name}`, { listedShannons: listed });
  deps.recordFundFlow(buildLiquidationFundFlow(tile, snap, userLockHash, listed));
  deps.logTx(`[L1 LIQUIDATED] ${tile.name} · CKB sent to your JoyID in conquer tx`, "text-amber-400 font-bold");
  deps.showToast(`${tile.name} conquered from you · CKB paid to your JoyID on-chain`, "warning");
}
