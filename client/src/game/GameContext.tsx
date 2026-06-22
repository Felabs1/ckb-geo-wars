import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Bot,
  Citizen,
  CitizenYieldRow,
  ConquestTxBreakdown,
  GridInitPayload,
  LastTributeEvent,
  Nation,
  SuperpowerScore,
  Tile,
  Toast,
  ToastType,
  TxLogEntry,
} from "./types";
import {
  computeConquestBreakdown,
  computeNationScores,
  computeTopSuperpowers,
  conquestPayment,
  effectiveListedPrice,
  KINGMAKER_BONUS_RATE,
  NEW_PLAYER_BONUS,
  SEASON_DURATION_MS,
  TRIBUTE_RATE,
} from "./economy";
import {
  CO_CITIZENS_PER_NATION,
  createCoCitizens,
  personalEmpireValue,
  splitTributeAmongCitizens,
} from "./tribute";
import {
  ChainTerritorySnapshot,
  buildDemoConquestFlows,
  buildGameConquestFlows,
  chainDebug,
  createFundFlowRecord,
  normalizeMapIso,
  resolveOwnerId,
  sellerOnChainPayoutCapacity,
} from "../chain";
import type { FundFlowRecord, FundFlowTransfer } from "./fundFlowTypes";
import {
  ChainConquestBreakdown,
  kingmakerBonusShannons,
  listedBeforeConquest,
  shannonsToGameUnits,
} from "../chain/chainEconomy";
import { resolveOwnerNationFromSnap } from "../chain/nationIds";
import { stringToColor } from "./utils";

export interface ChainHandlers {
  syncFromChain: () => Promise<void>;
  bootstrapTerritory: (tile: Tile) => Promise<string>;
  conquerTerritory: (
    tile: Tile,
    homeNation: string
  ) => Promise<import("../chain/territoryCells").ConquestResult>;
  getUserLockHash: () => Promise<string | null>;
}

interface GameContextValue {
  wallet: number;
  totalYield: number;
  ownedValue: number;
  nations: Record<string, Nation>;
  grid: Record<string, Tile>;
  myNation: string;
  myNationColor: string;
  selectedHexId: string | null;
  topSuperpowers: string[];
  superpowerScores: SuperpowerScore[];
  citizenYieldRows: CitizenYieldRow[];
  lastTributeEvent: LastTributeEvent | null;
  lastConquestBreakdown: ConquestTxBreakdown | null;
  lastFundFlow: FundFlowRecord | null;
  protocolTreasury: number;
  seasonTimeRemaining: number;
  seasonProgress: number;
  isSimulating: boolean;
  chainPending: boolean;
  gridReady: boolean;
  txLog: TxLogEntry[];
  toasts: Toast[];
  tps: number;
  hasPledged: boolean;
  getListedPrice: (tile: Tile) => number;
  getConquestCost: (tile: Tile) => number;
  initGrid: (payload: GridInitPayload) => void;
  pledgeNation: (nationName: string, color: string) => void;
  switchNation: (nationName: string, color: string, fee: number) => boolean;
  selectTerritory: (id: string) => void;
  userConquerTile: () => void;
  registerTerritoryOnChain: () => void;
  registerChainHandlers: (handlers: ChainHandlers | null) => void;
  applyChainSnapshots: (
    snapshots: ChainTerritorySnapshot[],
    userLockHash: string | null
  ) => void;
  applyLocalChainConquest: (
    tileId: string,
    homeNation: string,
    userLockHash: string,
    listedPriceShannons: bigint
  ) => void;
  recordChainConquestEconomics: (params: {
    tileName: string;
    tileId: string;
    breakdown: ChainConquestBreakdown;
    wasUnclaimed: boolean;
    victimNation: string;
    buyerLockHash: string;
    buyerAddress?: string | null;
    victimOwnerLockHash: string | null;
    sellerPayoutOnChain?: bigint;
  }) => void;
  prependOnChainFundFlow: (params: {
    title: string;
    txHash: string;
    onChainTransfers: FundFlowTransfer[];
  }) => void;
  recordFundFlow: (record: FundFlowRecord) => void;
  showChainToast: (message: string, type: ToastType) => void;
  logChainTx: (message: string, colorClass: string) => void;
  toggleSimulation: () => void;
  registerTileVisualUpdate: (
    fn: (tile: Tile, nations: Record<string, Nation>) => void
  ) => void;
  syncAllTileVisuals: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}

let idCounter = 0;
function nextId(): string {
  idCounter += 1;
  return String(idCounter);
}

const PLEDGE_STORAGE_KEY = "ckb-geo-wars-pledge";
const TESTNET_STORAGE_KEY = "ckb-geo-wars-testnet";

interface SavedPledge {
  myNation: string;
  myNationColor: string;
  coCitizens: Citizen[];
}

function readSavedPledge(): SavedPledge | null {
  try {
    const raw = sessionStorage.getItem(PLEDGE_STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as SavedPledge;
    if (!saved.myNation) return null;
    return saved;
  } catch {
    return null;
  }
}

function writeSavedPledge(
  myNation: string,
  myNationColor: string,
  coCitizens: Citizen[]
) {
  sessionStorage.setItem(
    PLEDGE_STORAGE_KEY,
    JSON.stringify({ myNation, myNationColor, coCitizens })
  );
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const savedPledgeRef = useRef(readSavedPledge());
  const [wallet, setWallet] = useState(10.0);
  const [totalYield, setTotalYield] = useState(0);
  const [nations, setNations] = useState<Record<string, Nation>>({});
  const [grid, setGrid] = useState<Record<string, Tile>>({});
  const [playableRegionIds, setPlayableRegionIds] = useState<string[]>([]);
  const [myNation, setMyNation] = useState(
    () => savedPledgeRef.current?.myNation ?? ""
  );
  const [myNationColor, setMyNationColor] = useState(
    () => savedPledgeRef.current?.myNationColor ?? "#10b981"
  );
  const hasPledged = myNation !== "";
  const [selectedHexId, setSelectedHexId] = useState<string | null>(null);
  const [topSuperpowers, setTopSuperpowers] = useState<string[]>([]);
  const [superpowerScores, setSuperpowerScores] = useState<SuperpowerScore[]>(
    []
  );
  const [isSimulating, setIsSimulating] = useState(
    () => sessionStorage.getItem(TESTNET_STORAGE_KEY) === "true"
  );
  const [chainPending, setChainPending] = useState(false);
  const [gridReady, setGridReady] = useState(false);
  const [txLog, setTxLog] = useState<TxLogEntry[]>([
    {
      id: nextId(),
      message: "System Genesis. Season 1 economy rules active.",
      colorClass: "text-slate-600",
    },
  ]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [tps, setTps] = useState(0);
  const [coCitizens, setCoCitizens] = useState<Citizen[]>(
    () => savedPledgeRef.current?.coCitizens ?? []
  );
  const [citizenYields, setCitizenYields] = useState<Record<string, number>>(
    {}
  );
  const [lastTributeEvent, setLastTributeEvent] =
    useState<LastTributeEvent | null>(null);
  const [lastConquestBreakdown, setLastConquestBreakdown] =
    useState<ConquestTxBreakdown | null>(null);
  const [lastFundFlow, setLastFundFlow] = useState<FundFlowRecord | null>(null);
  const [protocolTreasury, setProtocolTreasury] = useState(0);
  const [seasonStart, setSeasonStart] = useState(() => Date.now());
  const [seasonTick, setSeasonTick] = useState(0);

  const botsRef = useRef<Bot[]>([]);
  const coCitizensRef = useRef<Citizen[]>(
    savedPledgeRef.current?.coCitizens ?? []
  );
  const gridReadyRef = useRef(false);
  const initialGridRef = useRef<Record<string, Tile>>({});
  const totalTxRef = useRef(0);
  const tileVisualRef = useRef<
    ((tile: Tile, nations: Record<string, Nation>) => void) | null
  >(null);
  const gridRef = useRef(grid);
  const nationsRef = useRef(nations);
  const myNationRef = useRef(myNation);
  const myNationColorRef = useRef(myNationColor);
  const topSuperpowersRef = useRef(topSuperpowers);
  const seasonProgressRef = useRef(0);
  const chainHandlersRef = useRef<ChainHandlers | null>(null);

  gridRef.current = grid;
  nationsRef.current = nations;
  myNationRef.current = myNation;
  myNationColorRef.current = myNationColor;
  topSuperpowersRef.current = topSuperpowers;
  coCitizensRef.current = coCitizens;

  const seasonTimeRemaining = Math.max(0, SEASON_DURATION_MS - (Date.now() - seasonStart));
  const seasonProgress = Math.min(1, (Date.now() - seasonStart) / SEASON_DURATION_MS);
  seasonProgressRef.current = seasonProgress;

  const getListedPrice = useCallback(
    (tile: Tile) => effectiveListedPrice(tile, seasonProgressRef.current),
    []
  );

  const getConquestCost = useCallback(
    (tile: Tile) => conquestPayment(getListedPrice(tile)),
    [getListedPrice]
  );

  const getCitizensOfNation = useCallback(
    (nation: string, pledged: boolean, playerNation: string): Citizen[] => {
      const list: Citizen[] = [];
      if (pledged && playerNation === nation) {
        list.push({ id: "You", label: "You", pledgedNation: nation });
      }
      coCitizensRef.current
        .filter((c) => c.pledgedNation === nation)
        .forEach((c) => list.push(c));
      botsRef.current
        .filter((b) => b.nation === nation)
        .forEach((b) =>
          list.push({
            id: b.id,
            label: `${nation.slice(0, 10)} Bot`,
            pledgedNation: nation,
          })
        );
      return list;
    },
    []
  );

  const buildCitizenYieldRows = useCallback(
    (
      nation: string,
      currentGrid: Record<string, Tile>,
      pledged: boolean,
      playerNation: string,
      yields: Record<string, number>
    ): CitizenYieldRow[] => {
      const citizens = getCitizensOfNation(nation, pledged, playerNation);
      const totalEmpire = citizens.reduce(
        (sum, c) => sum + personalEmpireValue(c.id, nation, currentGrid),
        0
      );

      return citizens.map((c) => {
        const empire = personalEmpireValue(c.id, nation, currentGrid);
        const sharePct =
          totalEmpire > 0 ? (empire / totalEmpire) * 100 : 0;

        return {
          citizenId: c.id,
          label: c.label,
          pledgedNation: nation,
          empire,
          sharePct,
          lifetimeYield: yields[c.id] ?? 0,
          isPlayer: c.id === "You",
        };
      });
    },
    [getCitizensOfNation]
  );

  const logTx = useCallback((message: string, colorClass: string) => {
    setTxLog((prev) => [
      { id: nextId(), message, colorClass },
      ...prev.slice(0, 49),
    ]);
  }, []);

  const addToProtocol = useCallback((amount: number) => {
    if (amount > 0) setProtocolTreasury((t) => t + amount);
  }, []);

  const spawnCoCitizens = useCallback(
    (nationName: string, nationColor: string) => {
      const citizens = createCoCitizens(nationName);
      setCoCitizens(citizens);
      coCitizensRef.current = citizens;
      writeSavedPledge(nationName, nationColor, citizens);
      logTx(
        `[CITIZENS] ${CO_CITIZENS_PER_NATION + 1} pledged to ${nationName}. Tribute requires land; max 40%/citizen.`,
        "text-slate-400"
      );
    },
    [logTx]
  );

  const showToast = useCallback((message: string, type: ToastType = "info") => {
    const id = nextId();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3300);
  }, []);

  const applySuperpowers = useCallback(
    (currentGrid: Record<string, Tile>, currentNations: Record<string, Nation>) => {
      const nationNames = Object.keys(currentNations);
      const scores = computeNationScores(currentGrid);
      nationNames.forEach((n) => {
        if (scores[n] === undefined) scores[n] = 0;
      });
      const sorted = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
      const top = sorted.filter((n) => scores[n] > 0).slice(0, 3);

      topSuperpowersRef.current = top;
      setTopSuperpowers(top);
      setSuperpowerScores(
        sorted
          .slice(0, 3)
          .filter((n) => scores[n] > 0)
          .map((n) => ({ nation: n, score: scores[n] }))
      );
    },
    []
  );

  const syncAllTileVisuals = useCallback(() => {
    const fn = tileVisualRef.current;
    if (!fn) return;
    Object.values(gridRef.current).forEach((tile) => {
      if (tile.ownerNation !== "Unclaimed") {
        fn(tile, nationsRef.current);
      }
    });
  }, []);

  const processImperialTribute = useCallback(
    (
      payment: number,
      buyerNation: string,
      currentGrid: Record<string, Tile>,
      hotspotsAfter: string[]
    ) => {
      if (hotspotsAfter.length === 0) return;

      const totalTribute = payment * TRIBUTE_RATE;
      const poolPerNation = totalTribute / hotspotsAfter.length;
      const hasPledgedRef = myNationRef.current !== "";
      const playerNation = myNationRef.current;
      let playerCredit = 0;
      let protocolFromTribute = 0;

      hotspotsAfter.forEach((nation) => {
        if (nation === buyerNation) return;

        const citizens = getCitizensOfNation(
          nation,
          hasPledgedRef,
          playerNation
        );
        const { shares, unallocated } = splitTributeAmongCitizens(
          poolPerNation,
          citizens,
          currentGrid
        );

        protocolFromTribute += unallocated;

        if (shares.length === 0) {
          protocolFromTribute += poolPerNation;
          return;
        }

        setCitizenYields((prev) => {
          const next = { ...prev };
          shares.forEach((s) => {
            next[s.citizenId] = (next[s.citizenId] ?? 0) + s.amount;
          });
          return next;
        });

        const playerShare = shares.find((s) => s.citizenId === "You");
        if (playerShare) playerCredit += playerShare.amount;

        if (nation === playerNation) {
          setLastTributeEvent({
            nation,
            totalPool: poolPerNation,
            buyerNation,
            shares,
            unallocated,
          });

          const topLines = shares
            .filter((s) => s.amount > 0.00001)
            .slice(0, 3)
            .map(
              (s) =>
                `${s.label} $${s.amount.toFixed(4)} (${s.sharePct.toFixed(0)}%)`
            )
            .join(", ");

          logTx(
            `[TRIBUTE] ${nation} $${poolPerNation.toFixed(4)} → ${topLines || "none (need land)"}${unallocated > 0 ? ` · $${unallocated.toFixed(4)} → protocol` : ""}`,
            "text-amber-400 font-bold"
          );
        }
      });

      if (protocolFromTribute > 0) addToProtocol(protocolFromTribute);

      if (playerCredit > 0) {
        setWallet((w) => w + playerCredit);
        setTotalYield((y) => y + playerCredit);
        if (Math.random() > 0.6) {
          showToast(`Tribute share: +$${playerCredit.toFixed(4)}`, "success");
        }
      }
    },
    [getCitizensOfNation, logTx, showToast, addToProtocol]
  );

  const resetSeason = useCallback(() => {
    const fresh = JSON.parse(JSON.stringify(initialGridRef.current)) as Record<
      string,
      Tile
    >;
    setGrid(fresh);
    gridRef.current = fresh;
    setWallet(10);
    setTotalYield(0);
    setCitizenYields({});
    setLastTributeEvent(null);
    setLastConquestBreakdown(null);
    setLastFundFlow(null);
    setSelectedHexId(null);
    setSeasonStart(Date.now());
    // Pledge (hasPledged, myNation, coCitizens) intentionally retained across seasons
    applySuperpowers(fresh, nationsRef.current);
    logTx(
      "== SEASON RESET · Map reset (your pledge is kept) ==",
      "text-emerald-500 font-bold"
    );
    showToast("New season — map reset, pledge retained", "info");
  }, [applySuperpowers, logTx, showToast]);

  const recordFundFlow = useCallback((record: FundFlowRecord) => {
    chainDebug.step("Economy", "recordFundFlow", {
      title: record.title,
      transferCount: record.transfers.length,
    });
    setLastFundFlow(record);
  }, []);

  const prependOnChainFundFlow = useCallback(
    (params: {
      title: string;
      txHash: string;
      onChainTransfers: FundFlowTransfer[];
    }) => {
      setLastFundFlow((prev) => {
        const merged: FundFlowRecord = {
          id: prev?.id ?? `flow-${Date.now()}`,
          title: params.title,
          txHash: params.txHash,
          explorerUrl: `https://testnet.explorer.nervos.org/transaction/${params.txHash.replace(/^0x/, "0x")}`,
          timestamp: Date.now(),
          transfers: [...params.onChainTransfers, ...(prev?.transfers ?? [])],
        };
        chainDebug.step("Economy", "prependOnChainFundFlow", merged);
        return merged;
      });
    },
    []
  );

  const executeConquest = useCallback(
    (tile: Tile, buyerId: string, buyerNation: string) => {
      const gridBefore = gridRef.current;
      const nationNames = Object.keys(nationsRef.current);
      const hotspotsBefore = computeTopSuperpowers(gridBefore, nationNames);

      const listedPrice = effectiveListedPrice(
        tile,
        seasonProgressRef.current
      );
      const breakdown = computeConquestBreakdown(listedPrice);
      const oldOwnerId = tile.ownerId;
      const victimNation = tile.ownerNation;

      if (buyerId === "You") {
        setWallet((w) => w - breakdown.payment);
      }

      if (oldOwnerId === "You") {
        setWallet((w) => w + breakdown.sellerPayout);
        showToast(
          `Liquidated! +$${breakdown.sellerPayout.toFixed(3)} (P $${breakdown.principal.toFixed(3)} + profit $${breakdown.profit.toFixed(3)} − fees)`,
          "warning"
        );
      }

      addToProtocol(breakdown.protocolFee);

      const nationColor =
        nationsRef.current[buyerNation]?.color ?? tile.color;
      const updatedTile: Tile = {
        ...tile,
        ownerId: buyerId,
        ownerNation: buyerNation,
        color: nationColor,
        price: breakdown.payment,
      };

      const gridAfter = { ...gridBefore, [tile.id]: updatedTile };
      gridRef.current = gridAfter;

      const hotspotsAfter = computeTopSuperpowers(gridAfter, nationNames);
      const isPlayer = buyerId === "You";

      let kingmakerBonus = 0;
      if (
        isPlayer &&
        victimNation !== "Unclaimed" &&
        hotspotsBefore.includes(victimNation) &&
        !hotspotsAfter.includes(victimNation)
      ) {
        kingmakerBonus = breakdown.payment * KINGMAKER_BONUS_RATE;
        setWallet((w) => w + kingmakerBonus);
        logTx(
          `[KINGMAKER] ${victimNation} dropped from Top 3! Bonus +$${kingmakerBonus.toFixed(4)}`,
          "text-red-400 font-bold"
        );
        showToast(`Kingmaker bonus: +$${kingmakerBonus.toFixed(4)}`, "success");
      }

      tileVisualRef.current?.(updatedTile, nationsRef.current);

      processImperialTribute(
        breakdown.payment,
        buyerNation,
        gridAfter,
        hotspotsAfter
      );

      const tributeRecipients: Array<{
        label: string;
        id: string;
        amount: number;
      }> = [];
      if (hotspotsAfter.length > 0) {
        const poolPerNation =
          (breakdown.payment * TRIBUTE_RATE) / hotspotsAfter.length;
        hotspotsAfter.forEach((nation) => {
          if (nation === buyerNation) return;
          const citizens = getCitizensOfNation(
            nation,
            buyerId === "You",
            buyerNation
          );
          const { shares } = splitTributeAmongCitizens(
            poolPerNation,
            citizens,
            gridAfter
          );
          shares.forEach((s) => {
            if (s.amount > 0) {
              tributeRecipients.push({
                label: s.label,
                id: s.citizenId,
                amount: s.amount,
              });
            }
          });
        });
      }

      if (isPlayer) {
        recordFundFlow(
          createFundFlowRecord({
            title: `Conquest · ${tile.name}`,
            transfers: buildDemoConquestFlows({
              buyerId: "You",
              sellerId: oldOwnerId,
              wasUnclaimed: victimNation === "Unclaimed",
              breakdown,
              tributeRecipients,
            }),
          })
        );
      }

      if (isPlayer) {
        applySuperpowers(gridAfter, nationsRef.current);
        setGrid(gridAfter);
        setLastConquestBreakdown({
          tileName: tile.name,
          listedPrice: breakdown.listedPrice,
          payment: breakdown.payment,
          principal: breakdown.principal,
          profit: breakdown.profit,
          protocolFee: breakdown.protocolFee,
          tributePool: breakdown.tributePool,
          sellerPayout: breakdown.sellerPayout,
          kingmakerBonus,
          hotspotsUsed: hotspotsAfter,
        });
        logTx(
          `You conquered ${tile.name} · paid $${breakdown.payment.toFixed(3)} (listed $${listedPrice.toFixed(3)})`,
          "text-emerald-400 font-bold"
        );
      } else {
        // Sync React state immediately so repossessed tiles aren't stuck as "ALREADY SECURED"
        applySuperpowers(gridAfter, nationsRef.current);
        setGrid(gridAfter);
      }

      totalTxRef.current += 1;
    },
    [
      applySuperpowers,
      logTx,
      processImperialTribute,
      showToast,
      addToProtocol,
      getCitizensOfNation,
      recordFundFlow,
    ]
  );

  const initGrid = useCallback(
    (payload: GridInitPayload) => {
      if (gridReadyRef.current) {
        setPlayableRegionIds(payload.playableRegionIds);
        syncAllTileVisuals();
        return;
      }

      gridReadyRef.current = true;
      setGridReady(true);
      setNations(payload.nations);
      setGrid(payload.tiles);
      setPlayableRegionIds(payload.playableRegionIds);
      initialGridRef.current = JSON.parse(
        JSON.stringify(payload.tiles)
      ) as Record<string, Tile>;

      botsRef.current = Object.keys(payload.nations).map((nation, index) => ({
        id: `bot_${index}`,
        nation,
      }));

      applySuperpowers(payload.tiles, payload.nations);
    },
    [applySuperpowers, syncAllTileVisuals]
  );

  const pledgeNation = useCallback(
    (nationName: string, color: string) => {
      if (myNationRef.current !== "") return;
      setMyNation(nationName);
      setMyNationColor(color);
      myNationRef.current = nationName;
      setWallet((w) => w + NEW_PLAYER_BONUS);
      spawnCoCitizens(nationName, color);
      logTx(
        `[PLEDGE] ${nationName} (free) + $${NEW_PLAYER_BONUS.toFixed(0)} join bonus`,
        "text-emerald-400 font-bold"
      );
      showToast(
        `Pledged to ${nationName} · +$${NEW_PLAYER_BONUS} join bonus`,
        "success"
      );
    },
    [logTx, showToast, spawnCoCitizens]
  );

  const switchNation = useCallback(
    (nationName: string, color: string, fee: number): boolean => {
      if (myNationRef.current === "" || nationName === myNationRef.current) {
        return false;
      }
      if (wallet < fee) {
        showToast("Insufficient balance for nation switch", "error");
        return false;
      }

      const previous = myNationRef.current;
      setWallet((w) => w - fee);
      addToProtocol(fee);
      setMyNation(nationName);
      setMyNationColor(color);
      myNationRef.current = nationName;
      spawnCoCitizens(nationName, color);
      setCitizenYields({});

      logTx(
        `[SWITCH] ${previous} → ${nationName} · fee $${fee.toFixed(3)} → protocol`,
        "text-amber-400 font-bold"
      );
      showToast(`Defected to ${nationName}`, "warning");
      return true;
    },
    [wallet, logTx, showToast, spawnCoCitizens, addToProtocol]
  );

  const registerChainHandlers = useCallback(
    (handlers: ChainHandlers | null) => {
      chainHandlersRef.current = handlers;
    },
    []
  );

  const applyChainSnapshots = useCallback(
    (snapshots: ChainTerritorySnapshot[], userLockHash: string | null) => {
      chainDebug.step("Grid", "applyChainSnapshots", {
        snapshotCount: snapshots.length,
        hasUserLockHash: Boolean(userLockHash),
        nationCount: Object.keys(nationsRef.current).length,
        gridTileCount: Object.keys(gridRef.current).length,
      });

      if (snapshots.length === 0) {
        chainDebug.warn("Grid", "applyChainSnapshots skipped — zero snapshots from indexer");
        return;
      }

      const nationNames = Object.keys(nationsRef.current);
      if (nationNames.length === 0) {
        chainDebug.warn(
          "Grid",
          "applyChainSnapshots skipped — map nations not loaded yet (wait for map init)"
        );
        return;
      }

      let changed = false;
      let tilesUpdated = 0;
      const nextGrid = { ...gridRef.current };

      snapshots.forEach((snap) => {
        Object.keys(nextGrid).forEach((tileId) => {
          if (normalizeMapIso(tileId) !== snap.countryIso) return;

          const tile = nextGrid[tileId];
          if (!tile) return;

          const prevTile = gridRef.current[tileId];
          const ownerId = resolveOwnerId(
            snap.ownerLockHash,
            userLockHash,
            snap.isUnclaimed
          );
          const isPlayerOwner = ownerId === "You";

          chainDebug.step("Grid", `apply snap → ${tile.name} (${tileId})`, {
            countryIso: snap.countryIso,
            outPoint: snap.outPoint,
            listedPriceShannons: snap.listedPriceShannons,
            isUnclaimed: snap.isUnclaimed,
            ownerId,
            prevOwnerId: prevTile?.ownerId,
          });

          if (
            userLockHash &&
            prevTile?.ownerId === "You" &&
            !isPlayerOwner &&
            !snap.isUnclaimed
          ) {
            const listed = listedBeforeConquest(snap.listedPriceShannons);
            chainDebug.step("Grid", `liquidation detected — ${tile.name}`, {
              listedShannons: listed,
            });
            recordFundFlow(
              createFundFlowRecord({
                title: `Liquidated · ${tile.name}`,
                transfers: [
                  {
                    from: {
                      label: "Conqueror JoyID",
                      lockHash: snap.ownerLockHash,
                    },
                    to: {
                      label: "Your JoyID",
                      lockHash: userLockHash,
                    },
                    amountShannons: sellerOnChainPayoutCapacity(listed),
                    amountGame: shannonsToGameUnits(
                      sellerOnChainPayoutCapacity(listed)
                    ),
                    kind: "on-chain",
                    note: "Real CKB sent in the conquer tx — check your JoyID balance",
                  },
                ],
              })
            );
            logTx(
              `[L1 LIQUIDATED] ${tile.name} · CKB sent to your JoyID in conquer tx`,
              "text-amber-400 font-bold"
            );
            showToast(
              `${tile.name} conquered from you · CKB paid to your JoyID on-chain`,
              "warning"
            );
          }

          let ownerNation = resolveOwnerNationFromSnap(snap, nationNames, {
            existingOwnerNation: tile.ownerNation,
            playerHomeNation: myNationRef.current,
            isPlayerOwner,
          });

          if (!snap.isUnclaimed && ownerNation === "Unclaimed") {
            ownerNation =
              tile.ownerNation !== "Unclaimed"
                ? tile.ownerNation
                : myNationRef.current || tile.ownerNation;
          }

          const nationColor =
            ownerNation === "Unclaimed"
              ? "#1e293b"
              : isPlayerOwner && myNationColorRef.current
                ? myNationColorRef.current
                : nationsRef.current[ownerNation]?.color ??
                  stringToColor(ownerNation);

          nextGrid[tileId] = {
            ...tile,
            chain: {
              outPoint: snap.outPoint,
              listedPriceShannons: snap.listedPriceShannons,
              ownerLockHash: snap.ownerLockHash,
            },
            ownerId,
            ownerNation,
            color: nationColor,
            price: Number(snap.listedPriceShannons) / 100_000_000,
          };
          changed = true;
          tilesUpdated += 1;
        });
      });

      if (changed) {
        chainDebug.step("Grid", "applyChainSnapshots applied", { tilesUpdated });
        gridRef.current = nextGrid;
        setGrid(nextGrid);
        applySuperpowers(nextGrid, nationsRef.current);
        syncAllTileVisuals();
      } else {
        chainDebug.warn(
          "Grid",
          "applyChainSnapshots — no matching map tiles for chain ISO codes",
          { chainIsos: snapshots.map((s) => s.countryIso) }
        );
      }
    },
    [applySuperpowers, syncAllTileVisuals, logTx, showToast, recordFundFlow]
  );

  const recordChainConquestEconomics = useCallback(
    (params: {
      tileName: string;
      tileId: string;
      breakdown: ChainConquestBreakdown;
      wasUnclaimed: boolean;
      victimNation: string;
      buyerLockHash: string;
      buyerAddress?: string | null;
      victimOwnerLockHash: string | null;
      sellerPayoutOnChain?: bigint;
    }) => {
      chainDebug.step("Economy", "recordChainConquestEconomics", params);
      const {
        tileName,
        breakdown,
        wasUnclaimed,
        victimNation,
        buyerLockHash,
        buyerAddress,
        victimOwnerLockHash,
        sellerPayoutOnChain = 0n,
      } = params;
      const gridBefore = gridRef.current;
      const nationNames = Object.keys(nationsRef.current);
      const hotspotsBefore = computeTopSuperpowers(gridBefore, nationNames);

      const payment = shannonsToGameUnits(breakdown.paymentShannons);
      const listed = shannonsToGameUnits(breakdown.listedShannons);
      const principal = shannonsToGameUnits(breakdown.principalShannons);
      const profit = shannonsToGameUnits(breakdown.profitShannons);
      const protocolFee = shannonsToGameUnits(breakdown.protocolFeeShannons);
      const tributePool = shannonsToGameUnits(breakdown.tributePoolShannons);
      const sellerPayout = shannonsToGameUnits(breakdown.sellerPayoutShannons);

      setWallet((w) => w - payment);
      addToProtocol(protocolFee);

      const gridAfter = { ...gridRef.current };
      const hotspotsAfter = computeTopSuperpowers(gridAfter, nationNames);

      const tributeRecipients: Array<{
        label: string;
        lockHash: string;
        amountGame: number;
      }> = [];
      if (hotspotsAfter.length > 0) {
        const poolPerNation = tributePool / hotspotsAfter.length;
        hotspotsAfter.forEach((nation) => {
          if (nation === myNationRef.current) return;
          const citizens = getCitizensOfNation(
            nation,
            true,
            myNationRef.current
          );
          const { shares } = splitTributeAmongCitizens(
            poolPerNation,
            citizens,
            gridAfter
          );
          shares.forEach((s) => {
            if (s.amount > 0) {
              tributeRecipients.push({
                label: s.label,
                lockHash: `citizen:${s.citizenId}`,
                amountGame: s.amount,
              });
            }
          });
        });
      }

      recordFundFlow(
        createFundFlowRecord({
          title: `Conquest · ${tileName}`,
          transfers: buildGameConquestFlows({
            buyerLockHash,
            buyerAddress,
            sellerLockHash: victimOwnerLockHash,
            wasUnclaimed,
            listedShannons: breakdown.listedShannons,
            sellerOnChainShannons: sellerPayoutOnChain,
            tributeRecipients,
          }),
        })
      );

      let kingmakerBonus = 0;
      if (
        !wasUnclaimed &&
        victimNation !== "Unclaimed" &&
        hotspotsBefore.includes(victimNation) &&
        !hotspotsAfter.includes(victimNation)
      ) {
        kingmakerBonus = shannonsToGameUnits(
          kingmakerBonusShannons(breakdown.paymentShannons)
        );
        setWallet((w) => w + kingmakerBonus);
        logTx(
          `[KINGMAKER] ${victimNation} dropped from Top 3! +${kingmakerBonus.toFixed(4)} CKB`,
          "text-red-400 font-bold"
        );
        showToast(`Kingmaker bonus: +${kingmakerBonus.toFixed(4)} CKB`, "success");
      }

      processImperialTribute(
        payment,
        myNationRef.current,
        gridAfter,
        hotspotsAfter
      );

      setLastConquestBreakdown({
        tileName,
        listedPrice: listed,
        payment,
        principal,
        profit,
        protocolFee,
        tributePool,
        sellerPayout,
        kingmakerBonus,
        hotspotsUsed: hotspotsAfter,
      });

      applySuperpowers(gridAfter, nationsRef.current);
      logTx(
        `[L1] Conquered ${tileName} · paid ${payment.toFixed(4)} CKB (listed ${listed.toFixed(4)}) · next listed ${shannonsToGameUnits(breakdown.paymentShannons).toFixed(4)} CKB`,
        "text-emerald-400 font-bold"
      );
      chainDebug.step("Economy", "recordChainConquestEconomics done", {
        payment,
        tributePool,
        hotspotsAfter,
        kingmakerBonus,
      });
    },
    [
      addToProtocol,
      applySuperpowers,
      getCitizensOfNation,
      logTx,
      processImperialTribute,
      recordFundFlow,
      showToast,
    ]
  );

  const applyLocalChainConquest = useCallback(
    (
      tileId: string,
      homeNation: string,
      userLockHash: string,
      listedPriceShannons: bigint
    ) => {
      const tile = gridRef.current[tileId];
      if (!tile?.chain) return;

      const color =
        myNationColorRef.current ||
        nationsRef.current[homeNation]?.color ||
        stringToColor(homeNation);

      const nextGrid = {
        ...gridRef.current,
        [tileId]: {
          ...tile,
          ownerId: "You" as const,
          ownerNation: homeNation,
          color,
          price: Number(listedPriceShannons) / 100_000_000,
          chain: {
            ...tile.chain,
            listedPriceShannons,
            ownerLockHash: userLockHash,
          },
        },
      };

      gridRef.current = nextGrid;
      setGrid(nextGrid);
      applySuperpowers(nextGrid, nationsRef.current);
      syncAllTileVisuals();
    },
    [applySuperpowers, syncAllTileVisuals]
  );

  const selectTerritory = useCallback((id: string) => {
    if (!gridRef.current[id]) return;
    setSelectedHexId(id);
  }, []);

  const userConquerTile = useCallback(() => {
    chainDebug.step("UI", "userConquerTile click", {
      selectedHexId,
      isSimulating,
      hasHandlers: Boolean(chainHandlersRef.current),
      myNation: myNationRef.current,
    });
    if (myNationRef.current === "") {
      chainDebug.warn("UI", "conquer blocked — no pledge");
      showToast("Pledge allegiance first", "error");
      return;
    }
    if (!selectedHexId || !gridRef.current[selectedHexId]) {
      chainDebug.warn("UI", "conquer blocked — no selected tile");
      return;
    }
    const tile = gridRef.current[selectedHexId];

    if (isSimulating && chainHandlersRef.current) {
      setChainPending(true);
      void chainHandlersRef.current
        .conquerTerritory(tile, myNationRef.current)
        .catch((err: unknown) => {
          chainDebug.error("UI", "conquerTerritory handler failed", err, {
            tileId: tile.id,
          });
          showToast(
            err instanceof Error ? err.message : "Conquest failed",
            "error"
          );
        })
        .finally(() => setChainPending(false));
      return;
    }

    if (isSimulating && !chainHandlersRef.current) {
      chainDebug.warn("UI", "conquer blocked — testnet on but chain handlers not registered");
    }

    const cost = getConquestCost(tile);

    if (wallet < cost) {
      showToast("Insufficient balance", "error");
      return;
    }

    executeConquest(tile, "You", myNationRef.current);
  }, [
    selectedHexId,
    wallet,
    executeConquest,
    showToast,
    getConquestCost,
    isSimulating,
  ]);

  const registerTerritoryOnChain = useCallback(() => {
    chainDebug.step("UI", "registerTerritoryOnChain click", {
      selectedHexId,
      isSimulating,
      hasHandlers: Boolean(chainHandlersRef.current),
    });
    if (!selectedHexId || !gridRef.current[selectedHexId]) {
      chainDebug.warn("UI", "register blocked — no selected tile");
      return;
    }
    const tile = gridRef.current[selectedHexId];
    if (tile.chain) {
      chainDebug.warn("UI", "register blocked — tile.chain already set locally", tile.chain);
      showToast(`${tile.name} is already on chain`, "info");
      return;
    }
    if (!chainHandlersRef.current) {
      chainDebug.warn("UI", "register blocked — no chain handlers");
      showToast("Connect JoyID and enable testnet mode", "error");
      return;
    }
    setChainPending(true);
    void (async () => {
      try {
        await chainHandlersRef.current!.syncFromChain();
        const fresh = gridRef.current[selectedHexId!];
        if (fresh?.chain) {
          chainDebug.warn("UI", "register aborted — chain sync found existing cell", fresh.chain);
          showToast(`${fresh.name} is already on chain`, "info");
          return;
        }
        await chainHandlersRef.current!.bootstrapTerritory(fresh ?? tile);
      } catch (err: unknown) {
        chainDebug.error("UI", "registerTerritoryOnChain failed", err, {
          tileId: tile.id,
        });
        showToast(
          err instanceof Error ? err.message : "Registration failed",
          "error"
        );
      } finally {
        setChainPending(false);
      }
    })();
  }, [selectedHexId, showToast, isSimulating]);

  const toggleSimulation = useCallback(() => {
    setIsSimulating((prev) => {
      const next = !prev;
      sessionStorage.setItem(TESTNET_STORAGE_KEY, String(next));
      logTx(
        next
          ? "== TESTNET MODE · Geo-Wars script linked =="
          : "== SIMULATION PAUSED · Demo economy ==",
        next ? "text-emerald-500 font-bold" : "text-amber-500"
      );
      if (next) {
        void chainHandlersRef.current?.syncFromChain();
      }
      return next;
    });
  }, [logTx]);

  const registerTileVisualUpdate = useCallback(
    (fn: (tile: Tile, nations: Record<string, Nation>) => void) => {
      tileVisualRef.current = fn;
    },
    []
  );

  const ownedValue = useMemo(() => {
    return Object.values(grid)
      .filter((t) => t.ownerId === "You")
      .reduce((sum, t) => sum + t.price, 0);
  }, [grid]);

  const citizenYieldRows = useMemo(() => {
    if (!hasPledged || !myNation) return [];
    return buildCitizenYieldRows(
      myNation,
      grid,
      hasPledged,
      myNation,
      citizenYields
    ).sort((a, b) => b.empire - a.empire);
  }, [hasPledged, myNation, grid, citizenYields, buildCitizenYieldRows]);

  useEffect(() => {
    const id = setInterval(() => setSeasonTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const seasonEndedRef = useRef(false);
  useEffect(() => {
    if (
      seasonTimeRemaining <= 0 &&
      Object.keys(initialGridRef.current).length > 0 &&
      !seasonEndedRef.current
    ) {
      seasonEndedRef.current = true;
      resetSeason();
      window.setTimeout(() => {
        seasonEndedRef.current = false;
      }, 3000);
    }
  }, [seasonTimeRemaining, seasonTick, resetSeason]);

  useEffect(() => {
    if (isSimulating) return;
    setGrid({ ...gridRef.current });
    applySuperpowers(gridRef.current, nationsRef.current);
  }, [isSimulating, applySuperpowers]);

  // Demo bots only — not during L1 testnet play.
  useEffect(() => {
    if (isSimulating) return;

    const interval = setInterval(() => {
      const bots = botsRef.current;
      const currentGrid = gridRef.current;
      const playable = playableRegionIds;
      if (bots.length === 0 || playable.length === 0) return;

      const bot = bots[Math.floor(Math.random() * bots.length)];
      const currentKing = topSuperpowersRef.current[0];
      const kingTiles = currentKing
        ? Object.values(currentGrid).filter(
            (t) =>
              t.ownerNation === currentKing && t.ownerNation !== bot.nation
          )
        : [];
      const playerTiles = Object.values(currentGrid).filter(
        (t) => t.ownerId === "You" && bot.nation !== myNationRef.current
      );

      const roll = Math.random();
      let targetId: string | null = null;

      if (roll < 0.3 && kingTiles.length > 0) {
        targetId = kingTiles[Math.floor(Math.random() * kingTiles.length)].id;
      } else if (roll < 0.5 && playerTiles.length > 0) {
        targetId =
          playerTiles[Math.floor(Math.random() * playerTiles.length)].id;
      } else {
        targetId = playable[Math.floor(Math.random() * playable.length)];
      }

      const tile = currentGrid[targetId];
      const listed = effectiveListedPrice(tile, seasonProgressRef.current);
      if (
        tile &&
        listed < 50.0 &&
        tile.ownerNation !== bot.nation
      ) {
        executeConquest(tile, bot.id, bot.nation);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating, playableRegionIds, executeConquest]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTps(totalTxRef.current);
      totalTxRef.current = 0;
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const value: GameContextValue = {
    wallet,
    totalYield,
    ownedValue,
    nations,
    grid,
    myNation,
    myNationColor,
    selectedHexId,
    topSuperpowers,
    superpowerScores,
    citizenYieldRows,
    lastTributeEvent,
    lastConquestBreakdown,
    lastFundFlow,
    protocolTreasury,
    seasonTimeRemaining,
    seasonProgress,
    isSimulating,
    chainPending,
    gridReady,
    txLog,
    toasts,
    tps,
    hasPledged,
    getListedPrice,
    getConquestCost,
    initGrid,
    pledgeNation,
    switchNation,
    selectTerritory,
    userConquerTile,
    registerTerritoryOnChain,
    registerChainHandlers,
    applyChainSnapshots,
    applyLocalChainConquest,
    recordChainConquestEconomics,
    prependOnChainFundFlow,
    recordFundFlow,
    showChainToast: showToast,
    logChainTx: logTx,
    toggleSimulation,
    registerTileVisualUpdate,
    syncAllTileVisuals,
  };

  return (
    <GameContext.Provider value={value}>{children}</GameContext.Provider>
  );
}
