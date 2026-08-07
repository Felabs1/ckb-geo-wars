import { useCallback } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { bootstrapTerritoryOnChain, chainDebug } from "../../chain";
import { TESTNET_EXPLORER_TX } from "../../chain/config";
import type { Tile } from "../../game/types";
import type { FundFlowRecord } from "../../game/fundFlowTypes";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";
import { requireSignerAndClient } from "./requireSignerAndClient";
import { checkExistingRegistration } from "./checkExistingRegistration";
import { recordRegisterFundFlow } from "./recordRegisterFundFlow";
import { scheduleBackgroundResync } from "./scheduleBackgroundResync";

type SyncFromChainFn = (reason?: string) => Promise<void>;
type LogChainTxFn = (message: string, colorClass: string) => void;
type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;

interface BootstrapTerritoryDeps {
  signer: ccc.Signer | undefined;
  client: ccc.Client | undefined;
  refs: ChainIntegrationRefs;
  syncFromChain: SyncFromChainFn;
  refreshUserIdentity: () => Promise<void>;
  logChainTx: LogChainTxFn;
  showChainToast: ShowChainToastFn;
  recordFundFlow: (record: FundFlowRecord) => void;
}

/**
 * Bounded exception (see refactor plan): registers a territory on chain via a
 * balance-before / tx / balance-after sandwich — those three statements must
 * stay adjacent and in order, or the recorded fund-flow delta would be wrong.
 * Every other step is its own ≤10-line file; this only sequences them.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useBootstrapTerritory(deps: BootstrapTerritoryDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback(async (tile: Tile) => {
    chainDebug.step("Register", "bootstrapTerritory handler", { tileId: tile.id, tileName: tile.name });
    const { signer, client } = requireSignerAndClient(deps.signer, deps.client);
    await deps.refreshUserIdentity();
    await checkExistingRegistration(client, tile, deps.syncFromChain);

    const balanceBefore = await signer.getBalance();
    deps.logChainTx(`Registering ${tile.name} on testnet…`, "text-amber-400");
    const { txHash } = await bootstrapTerritoryOnChain(signer, tile.id);
    const balanceAfter = await signer.getBalance();

    await recordRegisterFundFlow({ client, txHash, tile, refs: deps.refs, balanceBefore, balanceAfter, recordFundFlow: deps.recordFundFlow });
    deps.logChainTx(`[L1] Registered ${tile.name} · ${TESTNET_EXPLORER_TX(txHash)}`, "text-emerald-400 font-bold");
    deps.showChainToast(`${tile.name} registered on chain`, "success");
    scheduleBackgroundResync(deps.syncFromChain, "post-register");
    return txHash;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.signer, deps.client, deps.logChainTx, deps.showChainToast, deps.syncFromChain, deps.refreshUserIdentity, deps.recordFundFlow]);
}
