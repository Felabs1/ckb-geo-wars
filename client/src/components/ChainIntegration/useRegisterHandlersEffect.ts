import { useEffect } from "react";
import { chainDebug } from "../../chain";
import type { ChainHandlers } from "../../game/GameContext";
import type { Tile } from "../../game/types";
import type { ConquestResult } from "../../chain/territoryCells";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";

interface RegisterHandlersDeps {
  registerChainHandlers: (handlers: ChainHandlers | null) => void;
  syncFromChain: (reason?: string) => Promise<void>;
  bootstrapTerritory: (tile: Tile) => Promise<string>;
  conquerTerritory: (tile: Tile, homeNation: string) => Promise<ConquestResult>;
  refs: ChainIntegrationRefs;
}

export function useRegisterHandlersEffect(deps: RegisterHandlersDeps): void {
  useEffect(() => {
    chainDebug.step("Bridge", "registerChainHandlers"); deps.registerChainHandlers({
      syncFromChain: () => deps.syncFromChain("handler"), bootstrapTerritory: deps.bootstrapTerritory,
      conquerTerritory: deps.conquerTerritory, getUserLockHash: async () => deps.refs.userLockHashRef.current,
    });
    return () => { chainDebug.step("Bridge", "unregisterChainHandlers"); deps.registerChainHandlers(null); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.registerChainHandlers, deps.syncFromChain, deps.bootstrapTerritory, deps.conquerTerritory]);
}
