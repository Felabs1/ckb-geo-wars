import type { Dispatch, SetStateAction } from "react";
import type { Tile, Nation, ConquestTxBreakdown } from "../../../types";
import type { ConquestBreakdown } from "../../../economy";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;

export interface CommitConquestGridArgs {
  isPlayer: boolean;
  tile: Tile;
  gridAfter: Record<string, Tile>;
  nations: Record<string, Nation>;
  breakdown: ConquestBreakdown;
  kingmakerBonus: number;
  hotspotsAfter: string[];
  listedPrice: number;
  applySuperpowers: ApplySuperpowersFn;
  setGrid: Dispatch<SetStateAction<Record<string, Tile>>>;
  setLastConquestBreakdown: Dispatch<SetStateAction<ConquestTxBreakdown | null>>;
  logTx: LogTxFn;
}

export function commitConquestGrid(a: CommitConquestGridArgs): void {
  a.applySuperpowers(a.gridAfter, a.nations);
  a.setGrid(a.gridAfter);
  if (!a.isPlayer) return;
  a.setLastConquestBreakdown({ tileName: a.tile.name, listedPrice: a.breakdown.listedPrice, payment: a.breakdown.payment, principal: a.breakdown.principal, profit: a.breakdown.profit, protocolFee: a.breakdown.protocolFee, tributePool: a.breakdown.tributePool, sellerPayout: a.breakdown.sellerPayout, kingmakerBonus: a.kingmakerBonus, hotspotsUsed: a.hotspotsAfter });
  a.logTx(`You conquered ${a.tile.name} · paid $${a.breakdown.payment.toFixed(3)} (listed $${a.listedPrice.toFixed(3)})`, "text-emerald-400 font-bold");
}
