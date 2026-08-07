import { useState } from "react";
import type { Toast, TxLogEntry } from "../../../types";
import { nextId } from "../../persistence";

export function useUiState() {
  const [selectedHexId, setSelectedHexId] = useState<string | null>(null);
  const [txLog, setTxLog] = useState<TxLogEntry[]>([
    { id: nextId(), message: "System Genesis. Season 1 economy rules active.", colorClass: "text-slate-600" },
  ]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [tps, setTps] = useState(0);
  const [chainPending, setChainPending] = useState(false);
  return { selectedHexId, setSelectedHexId, txLog, setTxLog, toasts, setToasts, tps, setTps, chainPending, setChainPending };
}
