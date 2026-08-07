import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";
import { commitGridUpdate } from "./commitGridUpdate";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;
type LogTxFn = (message: string, colorClass: string) => void;

export function commitSettledBoard(nextGrid: Record<string, Tile>, changed: number, gridRef: MutableRefObject<Record<string, Tile>>, setGrid: Dispatch<SetStateAction<Record<string, Tile>>>, nations: Record<string, Nation>, applySuperpowers: ApplySuperpowersFn, syncAllTileVisuals: () => void, logTx: LogTxFn): void {
  commitGridUpdate(nextGrid, gridRef, setGrid, nations, applySuperpowers, syncAllTileVisuals);
  logTx(`[CKB] Synced ${changed} settled territories from chain`, "text-emerald-400 font-bold");
}
