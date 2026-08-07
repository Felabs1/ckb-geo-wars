import { useCallback } from "react";
import { SwitchNationDeps } from "./SwitchNationDeps";
import { guardSwitchNation } from "./guardSwitchNation";
import { applySwitchNationState } from "./applySwitchNationState";
import { logSwitchNation } from "./logSwitchNation";

export function useSwitchNation(deps: SwitchNationDeps) {
  return useCallback((nationName: string, color: string, fee: number): boolean => {
    if (!guardSwitchNation(nationName, fee, deps)) return false;
    const previous = deps.myNationRef.current;
    applySwitchNationState(nationName, color, fee, deps);
    logSwitchNation(previous, nationName, fee, deps);
    return true;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.wallet, deps.logTx, deps.showToast, deps.spawnCoCitizens, deps.addToProtocol]);
}
