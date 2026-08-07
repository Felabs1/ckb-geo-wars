import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation, Citizen, ConquestTxBreakdown } from "../../../types";
import type { FundFlowRecord } from "../../../fundFlowTypes";
import { chainDebug } from "../../../../chain";
import { computeTopSuperpowers } from "../../../economy";
import { RecordChainConquestParams } from "./RecordChainConquestParams";
import { convertChainBreakdownToGameUnits } from "./convertChainBreakdownToGameUnits";
import { collectChainTributeRecipients } from "./collectChainTributeRecipients";
import { recordChainConquestFundFlow } from "./recordChainConquestFundFlow";
import { computeChainKingmakerBonus } from "./computeChainKingmakerBonus";
import { applyChainKingmakerBonus } from "./applyChainKingmakerBonus";
import { commitChainConquestBreakdown } from "./commitChainConquestBreakdown";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type ProcessImperialTributeFn = (payment: number, buyerNation: string, grid: Record<string, Tile>, hotspotsAfter: string[]) => void;
type GetCitizensFn = (nation: string, pledged: boolean, playerNation: string) => Citizen[];
type RecordFundFlowFn = (record: FundFlowRecord) => void;

interface RecordChainConquestEconomicsDeps {
  gridRef: MutableRefObject<Record<string, Tile>>;
  nationsRef: MutableRefObject<Record<string, Nation>>;
  myNationRef: MutableRefObject<string>;
  setWallet: Dispatch<SetStateAction<number>>;
  setLastConquestBreakdown: Dispatch<SetStateAction<ConquestTxBreakdown | null>>;
  addToProtocol: (amount: number) => void;
  applySuperpowers: ApplySuperpowersFn;
  getCitizensOfNation: GetCitizensFn;
  logTx: LogTxFn;
  processImperialTribute: ProcessImperialTributeFn;
  recordFundFlow: RecordFundFlowFn;
  showToast: ShowToastFn;
}

/**
 * Bounded exception (see refactor plan): the on-chain twin of executeConquest
 * (147 lines originally). Every step is its own file; this orchestrator
 * sequences them in the original order against gridBefore/gridAfter.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useRecordChainConquestEconomics(deps: RecordChainConquestEconomicsDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback((params: RecordChainConquestParams) => {
    chainDebug.step("Economy", "recordChainConquestEconomics", params);
    const nationNames = Object.keys(deps.nationsRef.current);
    const hotspotsBefore = computeTopSuperpowers(deps.gridRef.current, nationNames);
    const units = convertChainBreakdownToGameUnits(params.breakdown);

    deps.setWallet((w) => w - units.payment);
    deps.addToProtocol(units.protocolFee);

    const gridAfter = { ...deps.gridRef.current };
    const hotspotsAfter = computeTopSuperpowers(gridAfter, nationNames);
    const myNation = deps.myNationRef.current;

    const tributeRecipients = collectChainTributeRecipients(units.tributePool, myNation, hotspotsAfter, gridAfter, deps.getCitizensOfNation);
    recordChainConquestFundFlow(params, params.breakdown, tributeRecipients, deps.recordFundFlow);

    const kingmakerBonus = computeChainKingmakerBonus(params.wasUnclaimed, params.victimNation, hotspotsBefore, hotspotsAfter, params.breakdown.paymentShannons);
    applyChainKingmakerBonus(params.victimNation, kingmakerBonus, deps.setWallet, deps.logTx, deps.showToast);

    deps.processImperialTribute(units.payment, myNation, gridAfter, hotspotsAfter);

    commitChainConquestBreakdown({
      tileName: params.tileName, units, kingmakerBonus, hotspotsAfter,
      paymentShannons: params.breakdown.paymentShannons, gridAfter, nations: deps.nationsRef.current,
      setLastConquestBreakdown: deps.setLastConquestBreakdown, applySuperpowers: deps.applySuperpowers, logTx: deps.logTx,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.addToProtocol, deps.applySuperpowers, deps.getCitizensOfNation, deps.logTx, deps.processImperialTribute, deps.recordFundFlow, deps.showToast]);
}
