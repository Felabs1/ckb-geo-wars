import { useCallback } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug, conquerTerritoryOnChain } from "../../chain";
import { TESTNET_EXPLORER_TX } from "../../chain/config";
import type { ChainConquestBreakdown } from "../../chain";
import type { Tile } from "../../game/types";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";
import { requireSignerAndClient } from "./requireSignerAndClient";
import { requireBuyerLockHash } from "./requireBuyerLockHash";
import { scheduleBackgroundResync } from "./scheduleBackgroundResync";

type SyncFromChainFn = (reason?: string) => Promise<void>;
type LogChainTxFn = (message: string, colorClass: string) => void;
type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;
type RecordChainConquestEconomicsFn = (params: {
  tileName: string; tileId: string; breakdown: ChainConquestBreakdown; wasUnclaimed: boolean;
  victimNation: string; buyerLockHash: string; buyerAddress?: string | null;
  victimOwnerLockHash: string | null; sellerPayoutOnChain?: bigint;
}) => void;
type AttachOnChainFlowsFn = (txHash: string, title: string, balanceBefore: bigint | null, balanceAfter: bigint | null, opts: { txKind: "register" | "conquer"; sellerLockHash?: string | null }) => Promise<void>;

interface ConquerTerritoryDeps {
  signer: ccc.Signer | undefined;
  client: ccc.Client | undefined;
  refs: ChainIntegrationRefs;
  syncFromChain: SyncFromChainFn;
  refreshUserIdentity: () => Promise<void>;
  logChainTx: LogChainTxFn;
  showChainToast: ShowChainToastFn;
  recordChainConquestEconomics: RecordChainConquestEconomicsFn;
  attachOnChainFlows: AttachOnChainFlowsFn;
}

/**
 * Bounded exception (see refactor plan): conquers a territory via a
 * balance-before / tx / balance-after sandwich — those three statements must
 * stay adjacent and in order, or the recorded fund-flow delta would be wrong.
 * Every other step is its own ≤10-line file; this only sequences them.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useConquerTerritory(deps: ConquerTerritoryDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback(async (tile: Tile, homeNation: string) => {
    chainDebug.step("Conquer", "conquerTerritory handler", { tileId: tile.id, tileName: tile.name, homeNation, cachedChain: tile.chain ?? null });
    const { signer, client } = requireSignerAndClient(deps.signer, deps.client);
    await deps.refreshUserIdentity();
    const buyerLockHash = requireBuyerLockHash(deps.refs.userLockHashRef.current);

    deps.logChainTx(`Signing conquest of ${tile.name}…`, "text-slate-400");
    const nationNames = Object.keys(deps.refs.nationsRef.current ?? {});

    const balanceBefore = await signer.getBalance();
    const result = await conquerTerritoryOnChain(signer, client, tile, homeNation, nationNames);
    const balanceAfter = await signer.getBalance();

    chainDebug.step("Conquer", "recordChainConquestEconomics", result);
    deps.recordChainConquestEconomics({
      tileName: tile.name, tileId: tile.id, breakdown: result.breakdown, wasUnclaimed: result.wasUnclaimed,
      victimNation: result.victimNation, buyerLockHash, buyerAddress: deps.refs.userAddressRef.current,
      victimOwnerLockHash: result.victimOwnerLockHash, sellerPayoutOnChain: result.sellerPayoutOnChain,
    });

    await deps.attachOnChainFlows(result.txHash, `Conquest · ${tile.name}`, balanceBefore, balanceAfter, {
      txKind: "conquer", sellerLockHash: result.victimOwnerLockHash,
    });

    deps.logChainTx(`[L1] Conquered ${tile.name} · ${TESTNET_EXPLORER_TX(result.txHash)}`, "text-emerald-400 font-bold");
    deps.showChainToast(`Conquest submitted for ${tile.name}`, "success");
    scheduleBackgroundResync(deps.syncFromChain, "post-conquer");

    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.signer, deps.client, deps.logChainTx, deps.showChainToast, deps.syncFromChain, deps.recordChainConquestEconomics, deps.refreshUserIdentity, deps.attachOnChainFlows]);
}
