import React from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { useGame } from "../../game/GameContext";
import { useChainIntegrationRefs } from "./useChainIntegrationRefs";
import { useRefreshUserIdentity } from "./useRefreshUserIdentity";
import { useSyncFromChain } from "./useSyncFromChain";
import { useAttachOnChainFlows } from "./useAttachOnChainFlows";
import { useBootstrapTerritory } from "./useBootstrapTerritory";
import { useConquerTerritory } from "./useConquerTerritory";
import { useWakeServerEffect } from "./useWakeServerEffect";
import { useSettledBoardSyncEffect } from "./useSettledBoardSyncEffect";
import { useRegisterHandlersEffect } from "./useRegisterHandlersEffect";
import { useInitialSyncRetriesEffect } from "./useInitialSyncRetriesEffect";
import { useSignerConnectEffect } from "./useSignerConnectEffect";

/**
 * Bridges JoyID / CCC to GameContext when testnet mode is active.
 * Renders nothing — only syncs chain state and registers tx handlers.
 *
 * Bounded exception (see refactor plan): composition root — React's rules of
 * hooks require every hook below to run unconditionally, in this exact
 * order, every render. Each hook it calls is independently ≤10 lines; this
 * file only wires them together, preserving the original callback/effect
 * dependency graph the single-component version had.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
const ChainIntegration: React.FC = () => {
  const signer = ccc.useSigner();
  const { client } = ccc.useCcc();
  const {
    isSimulating, nations, registerChainHandlers, applyChainSnapshots, recordChainConquestEconomics,
    prependOnChainFundFlow, recordFundFlow, showChainToast, logChainTx, gridReady,
    applySettledBoard, settlementTx, liveSessionActive,
  } = useGame();

  const refs = useChainIntegrationRefs(nations);
  const refreshUserIdentity = useRefreshUserIdentity({ signer, refs });
  const syncFromChain = useSyncFromChain({ client, signer, refs, applyChainSnapshots, showChainToast, gridReady, isSimulating, refreshUserIdentity });
  const attachOnChainFlows = useAttachOnChainFlows({ client, refs, prependOnChainFundFlow });
  const bootstrapTerritory = useBootstrapTerritory({ signer, client, refs, syncFromChain, refreshUserIdentity, logChainTx, showChainToast, recordFundFlow });
  const conquerTerritory = useConquerTerritory({ signer, client, refs, syncFromChain, refreshUserIdentity, logChainTx, showChainToast, recordChainConquestEconomics, attachOnChainFlows });

  useWakeServerEffect();
  useSettledBoardSyncEffect({ client, gridReady, liveSessionActive, settlementTx, isSimulating, applySettledBoard });
  useRegisterHandlersEffect({ registerChainHandlers, syncFromChain, bootstrapTerritory, conquerTerritory, refs });
  useInitialSyncRetriesEffect({ isSimulating, client, gridReady, syncFromChain });
  useSignerConnectEffect({ signer, isSimulating, syncFromChain, refreshUserIdentity });

  return null;
};

export default ChainIntegration;
