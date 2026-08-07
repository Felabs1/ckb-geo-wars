import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import { NEW_PLAYER_BONUS } from "../../../economy";
import { applyPledgeState } from "./applyPledgeState";

type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type SpawnCoCitizensFn = (nationName: string, nationColor: string) => void;

interface PledgeNationDeps {
  myNationRef: MutableRefObject<string>;
  setMyNation: Dispatch<SetStateAction<string>>;
  setMyNationColor: Dispatch<SetStateAction<string>>;
  setWallet: Dispatch<SetStateAction<number>>;
  logTx: LogTxFn;
  showToast: ShowToastFn;
  spawnCoCitizens: SpawnCoCitizensFn;
}

export function usePledgeNation(deps: PledgeNationDeps) {
  return useCallback((nationName: string, color: string) => {
    if (deps.myNationRef.current !== "") return;
    applyPledgeState(nationName, color, deps.setMyNation, deps.setMyNationColor, deps.myNationRef);
    deps.setWallet((w) => w + NEW_PLAYER_BONUS);
    deps.spawnCoCitizens(nationName, color);
    deps.logTx(`[PLEDGE] ${nationName} (free) + $${NEW_PLAYER_BONUS.toFixed(0)} join bonus`, "text-emerald-400 font-bold");
    deps.showToast(`Pledged to ${nationName} · +$${NEW_PLAYER_BONUS} join bonus`, "success");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.logTx, deps.showToast, deps.spawnCoCitizens]);
}
