import { useState } from "react";

export function useLiveSessionState() {
  const [liveSessionActive, setLiveSessionActive] = useState(false);
  const [livePlayers, setLivePlayers] = useState(0);
  const [settlementTx, setSettlementTx] = useState<string | null>(null);
  return { liveSessionActive, setLiveSessionActive, livePlayers, setLivePlayers, settlementTx, setSettlementTx };
}
