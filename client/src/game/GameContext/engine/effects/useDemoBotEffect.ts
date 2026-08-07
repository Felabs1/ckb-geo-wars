import { useEffect } from "react";
import { runBotConquestTick, RunBotConquestTickDeps } from "./runBotConquestTick";

export interface DemoBotEffectDeps extends RunBotConquestTickDeps {
  isSimulating: boolean;
  liveSessionActive: boolean;
}

/** Demo bots only — not during L1 testnet play or a live multiplayer session. */
export function useDemoBotEffect(deps: DemoBotEffectDeps): void {
  useEffect(() => {
    if (deps.isSimulating || deps.liveSessionActive) return;
    const interval = setInterval(() => runBotConquestTick(deps), 2500);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.isSimulating, deps.liveSessionActive, deps.playableRegionIds, deps.executeConquest]);
}
