import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation, Citizen, ConquestTxBreakdown } from "../../../types";
import type { FundFlowRecord } from "../../../fundFlowTypes";
import { computeConquestEconomics } from "./computeConquestEconomics";
import { applyConquestWalletChanges } from "./applyConquestWalletChanges";
import { computeKingmakerBonus } from "./computeKingmakerBonus";
import { applyKingmakerBonus } from "./applyKingmakerBonus";
import { collectDemoTributeRecipients } from "./collectDemoTributeRecipients";
import { recordDemoConquestFundFlow } from "./recordDemoConquestFundFlow";
import { commitConquestGrid } from "./commitConquestGrid";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type ProcessImperialTributeFn = (payment: number, buyerNation: string, grid: Record<string, Tile>, hotspotsAfter: string[]) => void;
type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];
type RecordFundFlowFn = (record: FundFlowRecord) => void;
type TileVisualFn = (tile: Tile, nations: Record<string, Nation>) => void;

interface ExecuteConquestDeps {
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  seasonProgressRef: MutableRefObject<number>;
  tileVisualRef: MutableRefObject<TileVisualFn | null>;
  totalTxRef: MutableRefObject<number>;
  setWallet: Dispatch<SetStateAction<number>>;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  setLastConquestBreakdown: Dispatch<SetStateAction<ConquestTxBreakdown | null>>;
  applySuperpowers: ApplySuperpowersFn;
  logTx: LogTxFn;
  processImperialTribute: ProcessImperialTributeFn;
  showToast: ShowToastFn;
  addToProtocol: (amount: number) => void;
  getCitizensOfNation: GetCitizensFn;
  recordFundFlow: RecordFundFlowFn;
}

/**
 * Bounded exception (see refactor plan): every sub-step below is its own
 * ≤10-line file; this orchestrator's only job is calling them in the EXACT
 * original order against gridBefore/gridAfter/hotspotsBefore/hotspotsAfter —
 * reordering or regrouping these calls would silently change kingmaker-bonus
 * and tribute-distribution results.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useExecuteConquest(deps: ExecuteConquestDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback((tile: Tile, buyerId: string, buyerNation: string) => {
    const eco = computeConquestEconomics(tile, buyerId, buyerNation, deps.gridRef.current, deps.nationsRef.current, deps.seasonProgressRef.current);
    applyConquestWalletChanges(buyerId, eco.oldOwnerId, eco.breakdown, deps.setWallet, deps.showToast);
    deps.addToProtocol(eco.breakdown.protocolFee);
    deps.gridRef.current = eco.gridAfter;

    const isPlayer = buyerId === "You";
    const kingmakerBonus = computeKingmakerBonus(isPlayer, eco.victimNation, eco.hotspotsBefore, eco.hotspotsAfter, eco.breakdown.payment);
    applyKingmakerBonus(eco.victimNation, kingmakerBonus, deps.setWallet, deps.logTx, deps.showToast);

    deps.tileVisualRef.current?.(eco.updatedTile, deps.nationsRef.current);
    deps.processImperialTribute(eco.breakdown.payment, buyerNation, eco.gridAfter, eco.hotspotsAfter);

    if (isPlayer) {
      const tributeRecipients = collectDemoTributeRecipients(eco.breakdown.payment, buyerId, buyerNation, eco.hotspotsAfter, eco.gridAfter, deps.getCitizensOfNation);
      recordDemoConquestFundFlow(tile, eco.oldOwnerId, eco.victimNation, eco.breakdown, tributeRecipients, deps.recordFundFlow);
    }

    commitConquestGrid({
      isPlayer, tile, gridAfter: eco.gridAfter, nations: deps.nationsRef.current, breakdown: eco.breakdown,
      kingmakerBonus, hotspotsAfter: eco.hotspotsAfter, listedPrice: eco.listedPrice,
      applySuperpowers: deps.applySuperpowers, setGrid: deps.setGrid,
      setLastConquestBreakdown: deps.setLastConquestBreakdown, logTx: deps.logTx,
    });

    deps.totalTxRef.current += 1;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.applySuperpowers, deps.logTx, deps.processImperialTribute, deps.showToast, deps.addToProtocol, deps.getCitizensOfNation, deps.recordFundFlow]);
}
