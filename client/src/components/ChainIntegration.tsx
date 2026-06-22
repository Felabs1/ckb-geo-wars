import React, { useCallback, useEffect, useRef } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import {
  bootstrapTerritoryOnChain,
  chainDebug,
  conquerTerritoryOnChain,
  fetchGeoWarsTerritories,
  fetchLiveTerritoryByIso,
  getUserLockHash,
  waitForIndexer,
} from "../chain";
import { TESTNET_EXPLORER_TX } from "../chain/config";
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
    showChainToast,
    logChainTx,
    gridReady,
  } = useGame();

  const userLockHashRef = useRef<string | null>(null);
  const syncingRef = useRef(false);
  const nationsRef = useRef(nations);
  nationsRef.current = nations;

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
        if (signer) {
          userLockHashRef.current = await getUserLockHash(signer);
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
    [client, signer, applyChainSnapshots, showChainToast, gridReady, isSimulating]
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

      const existing = await fetchLiveTerritoryByIso(client, tile.id);
      if (existing) {
        chainDebug.warn("Register", "already on chain — syncing UI", existing);
        await syncFromChain("register-duplicate-check");
        throw new Error(`${tile.name} is already registered on chain`);
      }

      logChainTx(`Registering ${tile.name} on testnet…`, "text-amber-400");
      const { txHash } = await bootstrapTerritoryOnChain(signer, tile.id);
      logChainTx(
        `[L1] Registered ${tile.name} · ${TESTNET_EXPLORER_TX(txHash)}`,
        "text-emerald-400 font-bold"
      );
      showChainToast(`${tile.name} registered on chain`, "success");
      chainDebug.step("Register", "waiting for indexer…");
      await waitForIndexer();
      await syncFromChain("post-register");
      return txHash;
    },
    [signer, client, logChainTx, showChainToast, syncFromChain]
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

      await syncFromChain("pre-conquer");

      logChainTx(`Signing conquest of ${tile.name}…`, "text-slate-400");
      const nationNames = Object.keys(nationsRef.current ?? {});

      const result = await conquerTerritoryOnChain(
        signer,
        client,
        tile,
        homeNation,
        nationNames
      );

      logChainTx(
        `[L1] Conquered ${tile.name} · ${TESTNET_EXPLORER_TX(result.txHash)}`,
        "text-emerald-400 font-bold"
      );
      showChainToast(`Conquest submitted for ${tile.name}`, "success");
      chainDebug.step("Conquer", "waiting for indexer…");
      await waitForIndexer();
      await syncFromChain("post-conquer");

      chainDebug.step("Conquer", "recordChainConquestEconomics", result);
      recordChainConquestEconomics({
        tileName: tile.name,
        tileId: tile.id,
        breakdown: result.breakdown,
        wasUnclaimed: result.wasUnclaimed,
        victimNation: result.victimNation,
      });

      return result;
    },
    [
      signer,
      client,
      logChainTx,
      showChainToast,
      syncFromChain,
      recordChainConquestEconomics,
    ]
  );

  useEffect(() => {
    chainDebug.step(
      "Bridge",
      "Geo-Wars L1 debug enabled — filter DevTools console by \"GeoWars\""
    );
  }, []);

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
      userLockHashRef.current = await getUserLockHash(signer);
      await syncFromChain("signer-connect");
    })();
  }, [signer, isSimulating, syncFromChain]);

  return null;
};

export default ChainIntegration;
