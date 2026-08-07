import type { Dispatch, SetStateAction } from "react";
import type { Tile, Nation, ConquestTxBreakdown } from "../../../types";
import { chainDebug } from "../../../../chain";
import { shannonsToGameUnits } from "../../../../chain/chainEconomy";
import { GameUnitBreakdown } from "./convertChainBreakdownToGameUnits";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;

export interface CommitChainConquestArgs {
  tileName: string;
  units: GameUnitBreakdown;
  kingmakerBonus: number;
  hotspotsAfter: string[];
  paymentShannons: bigint;
  gridAfter: Record<string, Tile>;
  nations: Record<string, Nation>;
  setLastConquestBreakdown: Dispatch<SetStateAction<ConquestTxBreakdown | null>>;
  applySuperpowers: ApplySuperpowersFn;
  logTx: LogTxFn;
}

export function commitChainConquestBreakdown(a: CommitChainConquestArgs): void {
  a.setLastConquestBreakdown({ tileName: a.tileName, listedPrice: a.units.listed, payment: a.units.payment, principal: a.units.principal, profit: a.units.profit, protocolFee: a.units.protocolFee, tributePool: a.units.tributePool, sellerPayout: a.units.sellerPayout, kingmakerBonus: a.kingmakerBonus, hotspotsUsed: a.hotspotsAfter });
  a.applySuperpowers(a.gridAfter, a.nations);
  a.logTx(`[L1] Conquered ${a.tileName} · paid ${a.units.payment.toFixed(4)} CKB (listed ${a.units.listed.toFixed(4)}) · next listed ${shannonsToGameUnits(a.paymentShannons).toFixed(4)} CKB`, "text-emerald-400 font-bold");
  chainDebug.step("Economy", "recordChainConquestEconomics done", { payment: a.units.payment, tributePool: a.units.tributePool, hotspotsAfter: a.hotspotsAfter, kingmakerBonus: a.kingmakerBonus });
}
