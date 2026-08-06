import React, { useCallback, useEffect, useRef } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import {
  bootstrapTerritoryOnChain,
  buildOnChainFlowsFromTx,
  chainDebug,
  conquerTerritoryOnChain,
  createFundFlowRecord,
  fetchGeoWarsTerritories,
  fetchLiveTerritoryByIso,
  getUserLockHash,
  waitForIndexer,
} from "../chain";
import { TESTNET_EXPLORER_TX } from "../chain/config";
import { fetchSettledBoard } from "../chain/boardState";
import { wakeGameServer } from "../net/gameSocket";
import { fikey } from "../fikey/session";
import { useGame } from "../game/GameContext";
import { Tile } from "../game/types";

/**
 * Bridges JoyID / CCC to GameContext when testnet mode is active.
 * Renders nothing — only syncs chain state and registers tx handlers.
 */
const ChainIntegration: React.FC = () => {
  const signer = ccc.useSigner();
  const { client } = ccc.useCcc();
  const {
    isSimulating,
    nations,
    registerChainHandlers,
    applyChainSnapshots,
    recordChainConquestEconomics,
    prependOnChainFundFlow,
    recordFundFlow,
    showChainToast,
    logChainTx,
    gridReady,
    applySettledBoard,
    settlementTx,
    liveSessionActive,
  } = useGame();

  const userLockHashRef = useRef<string | null>(null);
  const userAddressRef = useRef<string | null>(null);
  const syncingRef = useRef(false);
  const nationsRef = useRef(nations);
  nationsRef.current = nations;

  const refreshUserIdentity = useCallback(async () => {
    if (!signer) {
      userLockHashRef.current = null;
      userAddressRef.current = null;
      return;
    }
    userLockHashRef.current = await getUserLockHash(signer);
    try {
      userAddressRef.current = await signer.getRecommendedAddress();
    } catch {
      userAddressRef.current = null;
    }
  }, [signer]);

  const syncFromChain = useCallback(
    async (reason = "manual") => {
      if (!client) {
        chainDebug.warn("Sync", `skipped (${reason}) — no client`);
        return;
      }
      if (syncingRef.current) {
        chainDebug.warn("Sync", `skipped (${reason}) — sync already in progress`);
        return;
      }
      syncingRef.current = true;
      chainDebug.step("Sync", `start (${reason})`, {
        hasSigner: Boolean(signer),
        gridReady,
        isSimulating,
      });
      try {
        await refreshUserIdentity();
        if (userLockHashRef.current) {
          chainDebug.step("Sync", "user lock hash", {
            lockHash: userLockHashRef.current,
          });
        } else {
          chainDebug.warn("Sync", "no signer — syncing without user lock hash");
        }
        const snapshots = await fetchGeoWarsTerritories(client);
        chainDebug.step("Sync", `fetched ${snapshots.length} snapshot(s)`, snapshots);
        applyChainSnapshots(snapshots, userLockHashRef.current);
        chainDebug.step("Sync", `complete (${reason})`);
      } catch (err) {
        chainDebug.error("Sync", `failed (${reason})`, err);
        const message =
          err instanceof Error ? err.message : "Chain sync failed — check console";
        showChainToast(message, "error");
      } finally {
        syncingRef.current = false;
      }
    },
    [client, signer, applyChainSnapshots, showChainToast, gridReady, isSimulating, refreshUserIdentity]
  );

  const attachOnChainFlows = useCallback(
    async (
      txHash: string,
      title: string,
      balanceBefore: bigint | null,
      balanceAfter: bigint | null,
      opts: {
        txKind: "register" | "conquer";
        sellerLockHash?: string | null;
      }
    ) => {
      if (!client) return;

      const netFromWallet =
        balanceBefore != null && balanceAfter != null && balanceBefore > balanceAfter
          ? balanceBefore - balanceAfter
          : null;

      const onChain = await buildOnChainFlowsFromTx(client, txHash, {
        txKind: opts.txKind,
        userLockHash: userLockHashRef.current,
        userAddress: userAddressRef.current,
        sellerLockHash: opts.sellerLockHash,
        netFromWallet,
      });

      if (onChain.length > 0) {
        prependOnChainFundFlow({ title, txHash, onChainTransfers: onChain });
      }
    },
    [client, prependOnChainFundFlow]
  );

  const bootstrapTerritory = useCallback(
    async (tile: Tile) => {
      chainDebug.step("Register", "bootstrapTerritory handler", {
        tileId: tile.id,
        tileName: tile.name,
      });
      if (!signer || !client) {
        throw new Error("Connect JoyID first");
      }

      await refreshUserIdentity();

      const existing = await fetchLiveTerritoryByIso(client, tile.id);
      if (existing) {
        chainDebug.warn("Register", "already on chain — syncing UI", existing);
        await syncFromChain("register-duplicate-check");
        throw new Error(`${tile.name} is already registered on chain`);
      }

      const balanceBefore = await signer.getBalance();

      logChainTx(`Registering ${tile.name} on testnet…`, "text-amber-400");
      const { txHash } = await bootstrapTerritoryOnChain(signer, tile.id);

      const balanceAfter = await signer.getBalance();

      const onChain = await buildOnChainFlowsFromTx(client, txHash, {
        txKind: "register",
        userLockHash: userLockHashRef.current,
        userAddress: userAddressRef.current,
        netFromWallet:
          balanceBefore > balanceAfter ? balanceBefore - balanceAfter : null,
      });

      recordFundFlow(
        createFundFlowRecord({
          title: `Register · ${tile.name}`,
          txHash,
          transfers: onChain,
        })
      );

      logChainTx(
        `[L1] Registered ${tile.name} · ${TESTNET_EXPLORER_TX(txHash)}`,
        "text-emerald-400 font-bold"
      );
      showChainToast(`${tile.name} registered on chain`, "success");
      // Reconcile in the background so registering doesn't block the UI on a
      // fixed indexer sleep + full re-scan.
      void (async () => {
        await waitForIndexer(3000);
        await syncFromChain("post-register");
      })();
      return txHash;
    },
    [
      signer,
      client,
      logChainTx,
      showChainToast,
      syncFromChain,
      refreshUserIdentity,
      recordFundFlow,
    ]
  );

  const conquerTerritory = useCallback(
    async (tile: Tile, homeNation: string) => {
      chainDebug.step("Conquer", "conquerTerritory handler", {
        tileId: tile.id,
        tileName: tile.name,
        homeNation,
        cachedChain: tile.chain ?? null,
      });
      if (!signer || !client) {
        throw new Error("Connect JoyID first");
      }

      await refreshUserIdentity();

      const buyerLockHash = userLockHashRef.current;
      if (!buyerLockHash) {
        throw new Error("Could not resolve your JoyID lock hash");
      }

      logChainTx(`Signing conquest of ${tile.name}…`, "text-slate-400");
      const nationNames = Object.keys(nationsRef.current ?? {});

      const balanceBefore = await signer.getBalance();

      const result = await conquerTerritoryOnChain(
        signer,
        client,
        tile,
        homeNation,
        nationNames
      );

      const balanceAfter = await signer.getBalance();

      chainDebug.step("Conquer", "recordChainConquestEconomics", result);
      recordChainConquestEconomics({
        tileName: tile.name,
        tileId: tile.id,
        breakdown: result.breakdown,
        wasUnclaimed: result.wasUnclaimed,
        victimNation: result.victimNation,
        buyerLockHash,
        buyerAddress: userAddressRef.current,
        victimOwnerLockHash: result.victimOwnerLockHash,
        sellerPayoutOnChain: result.sellerPayoutOnChain,
      });

      await attachOnChainFlows(
        result.txHash,
        `Conquest · ${tile.name}`,
        balanceBefore,
        balanceAfter,
        {
          txKind: "conquer",
          sellerLockHash: result.victimOwnerLockHash,
        }
      );

      logChainTx(
        `[L1] Conquered ${tile.name} · ${TESTNET_EXPLORER_TX(result.txHash)}`,
        "text-emerald-400 font-bold"
      );
      showChainToast(`Conquest submitted for ${tile.name}`, "success");

      // Reconcile with chain truth in the BACKGROUND. The UI already shows the
      // conquest optimistically, so we no longer block the player on a fixed
      // indexer sleep + a full re-scan before they can act again.
      void (async () => {
        await waitForIndexer(3000);
        await syncFromChain("post-conquer");
      })();

      return result;
    },
    [
      signer,
      client,
      logChainTx,
      showChainToast,
      syncFromChain,
      recordChainConquestEconomics,
      refreshUserIdentity,
      attachOnChainFlows,
    ]
  );

  useEffect(() => {
    chainDebug.step(
      "Bridge",
      "Geo-Wars L1 debug enabled — filter DevTools console by \"GeoWars\""
    );
    // Nudge the game server awake on page load. On a free PaaS tier it spins
    // down when idle, so warming it here means it is ready by the time the
    // player finishes connecting their wallet and hits Enter Game.
    wakeGameServer();
  }, []);

  /**
   * Sync the settled board from CKB. This is the cross-device guarantee: after a
   * Fiber session settles, opening the game anywhere reads the same board from
   * chain. Runs on load and again whenever a settlement lands, but never during
   * a live session (the game server is authoritative while playing).
   */
  useEffect(() => {
    if (!client || !gridReady || liveSessionActive) return;
    let cancelled = false;
    void (async () => {
      try {
        const settled = await fetchSettledBoard(client);
        if (cancelled || !settled) {
          chainDebug.step("Settled", settled ? "cancelled" : "no settled board on chain yet");
          return;
        }
        // Match "You" by comparing the settled owner against our own lock hash.
        let myLockHash: string | null = null;
        const account = fikey.getAccount();
        if (account?.address) {
          try {
            myLockHash = (await ccc.Address.fromString(account.address, client)).script.hash();
          } catch {
            myLockHash = null;
          }
        }
        if (cancelled) return;
        chainDebug.step("Settled", `applying ${settled.tiles.length} settled tiles`, {
          settledAt: new Date(settled.ts).toISOString(),
        });
        applySettledBoard(settled.tiles, myLockHash);
      } catch (err) {
        chainDebug.error("Settled", "failed to read settled board", err);
      }
    })();
    return () => {
      cancelled = true;
    };
    // isSimulating is a dependency so that engaging the legacy testnet mode
    // re-applies the settled board on top of the old per-territory cells.
  }, [client, gridReady, liveSessionActive, settlementTx, isSimulating, applySettledBoard]);

  useEffect(() => {
    chainDebug.step("Bridge", "registerChainHandlers");
    registerChainHandlers({
      syncFromChain: () => syncFromChain("handler"),
      bootstrapTerritory,
      conquerTerritory,
      getUserLockHash: async () => userLockHashRef.current,
    });
    return () => {
      chainDebug.step("Bridge", "unregisterChainHandlers");
      registerChainHandlers(null);
    };
  }, [
    registerChainHandlers,
    syncFromChain,
    bootstrapTerritory,
    conquerTerritory,
  ]);

  useEffect(() => {
    if (!isSimulating) return;
    if (!client) {
      chainDebug.warn("Bridge", "testnet on but no CCC client yet");
      return;
    }
    if (!gridReady) {
      chainDebug.warn("Bridge", "testnet on but map grid not ready yet");
      return;
    }
    chainDebug.step("Bridge", "initial sync + retries scheduled");
    void syncFromChain("mount");
    const retry1 = window.setTimeout(() => void syncFromChain("retry-4s"), 4000);
    const retry2 = window.setTimeout(() => void syncFromChain("retry-10s"), 10000);
    return () => {
      window.clearTimeout(retry1);
      window.clearTimeout(retry2);
    };
  }, [isSimulating, client, gridReady, syncFromChain]);

  useEffect(() => {
    if (!signer || !isSimulating) return;
    chainDebug.step("Bridge", "signer connected — syncing");
    void (async () => {
      await refreshUserIdentity();
      await syncFromChain("signer-connect");
    })();
  }, [signer, isSimulating, syncFromChain, refreshUserIdentity]);

  return null;
};

export default ChainIntegration;
