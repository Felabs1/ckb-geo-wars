import type { GameContextValue } from "../types";
import { useGameEngine } from "./useGameEngine";

type Engine = ReturnType<typeof useGameEngine>;

/** Bounded exception (see refactor plan): pure data assembly, 49 fields —
 * no further logic to extract, same treatment as the other assemblers. */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function buildGameContextValue(engine: Engine): GameContextValue {
  return {
    wallet: engine.state.wallet,
    totalYield: engine.state.totalYield,
    ownedValue: engine.ownedValue,
    nations: engine.state.nations,
    grid: engine.state.grid,
    myNation: engine.state.myNation,
    myNationColor: engine.state.myNationColor,
    selectedHexId: engine.state.selectedHexId,
    topSuperpowers: engine.state.topSuperpowers,
    superpowerScores: engine.state.superpowerScores,
    citizenYieldRows: engine.citizenYieldRows,
    lastTributeEvent: engine.state.lastTributeEvent,
    lastConquestBreakdown: engine.state.lastConquestBreakdown,
    lastFundFlow: engine.state.lastFundFlow,
    protocolTreasury: engine.state.protocolTreasury,
    seasonTimeRemaining: engine.seasonTimeRemaining,
    seasonProgress: engine.seasonProgress,
    isSimulating: engine.state.isSimulating,
    chainPending: engine.state.chainPending,
    gridReady: engine.state.gridReady,
    txLog: engine.state.txLog,
    toasts: engine.state.toasts,
    tps: engine.state.tps,
    hasPledged: engine.hasPledged,
    getListedPrice: engine.getListedPrice,
    getConquestCost: engine.getConquestCost,
    initGrid: engine.initGrid,
    pledgeNation: engine.pledgeNation,
    switchNation: engine.switchNation,
    selectTerritory: engine.selectTerritory,
    userConquerTile: engine.userConquerTile,
    registerTerritoryOnChain: engine.registerTerritoryOnChain,
    registerChainHandlers: engine.registerChainHandlers,
    applyChainSnapshots: engine.applyChainSnapshots,
    applyLocalChainConquest: engine.applyLocalChainConquest,
    recordChainConquestEconomics: engine.recordChainConquestEconomics,
    prependOnChainFundFlow: engine.prependOnChainFundFlow,
    recordFundFlow: engine.recordFundFlow,
    showChainToast: engine.showToast,
    logChainTx: engine.logTx,
    toggleSimulation: engine.toggleSimulation,
    registerTileVisualUpdate: engine.registerTileVisualUpdate,
    syncAllTileVisuals: engine.syncAllTileVisuals,
    liveSessionActive: engine.state.liveSessionActive,
    livePlayers: engine.state.livePlayers,
    startLiveSession: engine.startLiveSession,
    endLiveSession: engine.endLiveSession,
    settleGame: engine.settleGame,
    settlementTx: engine.state.settlementTx,
    applySettledBoard: engine.applySettledBoard,
  };
}
