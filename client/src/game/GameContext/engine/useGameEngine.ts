import { useSavedPledgeRef } from "./useSavedPledgeRef";
import { useGameEngineState } from "./state/useGameEngineState";
import { useGameEngineRefs } from "./refs/useGameEngineRefs";
import { useMirrorStateToRefs } from "./useMirrorStateToRefs";
import { useSeasonProgressRef } from "./derived/useSeasonProgressRef";
import { useSeasonProgress } from "./derived/useSeasonProgress";
import { useOwnedValue } from "./derived/useOwnedValue";
import { useCitizenYieldRows } from "./derived/useCitizenYieldRows";
import { deriveHasPledged } from "./derived/deriveHasPledged";

import { useGetListedPrice } from "./commands/useGetListedPrice";
import { useGetConquestCost } from "./commands/useGetConquestCost";
import { useGetCitizensOfNation } from "./commands/useGetCitizensOfNation";
import { useBuildCitizenYieldRows } from "./commands/useBuildCitizenYieldRows";
import { useLogTx } from "./commands/useLogTx";
import { useAddToProtocol } from "./commands/useAddToProtocol";
import { useSpawnCoCitizens } from "./commands/useSpawnCoCitizens";
import { useShowToast } from "./commands/useShowToast";
import { useApplySuperpowers } from "./commands/useApplySuperpowers";
import { useSyncAllTileVisuals } from "./commands/useSyncAllTileVisuals";
import { useProcessImperialTribute } from "./commands/useProcessImperialTribute";
import { useResetSeason } from "./commands/useResetSeason";
import { useRecordFundFlow } from "./commands/useRecordFundFlow";
import { usePrependOnChainFundFlow } from "./commands/usePrependOnChainFundFlow";
import { useExecuteConquest } from "./commands/useExecuteConquest";
import { useInitGrid } from "./commands/useInitGrid";
import { usePledgeNation } from "./commands/usePledgeNation";
import { useSwitchNation } from "./commands/useSwitchNation";
import { useRegisterChainHandlers } from "./commands/useRegisterChainHandlers";
import { useApplyChainSnapshots } from "./commands/useApplyChainSnapshots";
import { useRecordChainConquestEconomics } from "./commands/useRecordChainConquestEconomics";
import { useApplyLocalChainConquest } from "./commands/useApplyLocalChainConquest";
import { useApplyServerTile } from "./commands/useApplyServerTile";
import { useApplyServerBoard } from "./commands/useApplyServerBoard";
import { useApplySettledBoard } from "./commands/useApplySettledBoard";
import { useEndLiveSession } from "./commands/useEndLiveSession";
import { useSettleGame } from "./commands/useSettleGame";
import { useStartLiveSession } from "./commands/useStartLiveSession";
import { useSelectTerritory } from "./commands/useSelectTerritory";
import { useUserConquerTile } from "./commands/useUserConquerTile";
import { useRegisterTerritoryOnChain } from "./commands/useRegisterTerritoryOnChain";
import { useToggleSimulation } from "./commands/useToggleSimulation";
import { useRegisterTileVisualUpdate } from "./commands/useRegisterTileVisualUpdate";

import { useSeasonTickEffect } from "./effects/useSeasonTickEffect";
import { useSeasonEndEffect } from "./effects/useSeasonEndEffect";
import { useIsSimulatingSyncEffect } from "./effects/useIsSimulatingSyncEffect";
import { useDemoBotEffect } from "./effects/useDemoBotEffect";
import { useTpsEffect } from "./effects/useTpsEffect";

/**
 * Bounded exception (see refactor plan): the composition root for the whole
 * game engine. React's rules of hooks require every one of these ~45 hooks to
 * be called unconditionally, in this exact order, every render — that's the
 * entirety of this function's job. Every hook it calls is independently
 * ≤10 lines; this file only wires them together, preserving the exact
 * dependency graph the original single-component GameProvider had.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useGameEngine() {
  const savedPledgeRef = useSavedPledgeRef();
  const state = useGameEngineState(savedPledgeRef);
  const refs = useGameEngineRefs(savedPledgeRef);
  useMirrorStateToRefs(state, refs);

  const seasonProgressRef = useSeasonProgressRef();
  const { seasonTimeRemaining, seasonProgress } = useSeasonProgress(state.seasonStart, seasonProgressRef);
  const ownedValue = useOwnedValue(state.grid);
  const hasPledged = deriveHasPledged(state.myNation);

  const getListedPrice = useGetListedPrice(seasonProgressRef);
  const getConquestCost = useGetConquestCost(getListedPrice);
  const getCitizensOfNation = useGetCitizensOfNation(refs.coCitizensRef, refs.botsRef);
  const buildCitizenYieldRows = useBuildCitizenYieldRows(getCitizensOfNation);
  const citizenYieldRows = useCitizenYieldRows(hasPledged, state.myNation, state.grid, state.citizenYields, buildCitizenYieldRows);

  const logTx = useLogTx(state.setTxLog);
  const addToProtocol = useAddToProtocol(state.setProtocolTreasury);
  const spawnCoCitizens = useSpawnCoCitizens(state.setCoCitizens, refs.coCitizensRef, logTx);
  const showToast = useShowToast(state.setToasts);
  const applySuperpowers = useApplySuperpowers({ topSuperpowersRef: refs.topSuperpowersRef, setTopSuperpowers: state.setTopSuperpowers, setSuperpowerScores: state.setSuperpowerScores });
  const syncAllTileVisuals = useSyncAllTileVisuals({ tileVisualRef: refs.tileVisualRef, gridRef: refs.gridRef, nationsRef: refs.nationsRef });
  const processImperialTribute = useProcessImperialTribute({ myNationRef: refs.myNationRef, setCitizenYields: state.setCitizenYields, setLastTributeEvent: state.setLastTributeEvent, setWallet: state.setWallet, setTotalYield: state.setTotalYield, getCitizensOfNation, logTx, showToast, addToProtocol });
  const resetSeason = useResetSeason({ setGrid: state.setGrid, setWallet: state.setWallet, setTotalYield: state.setTotalYield, setCitizenYields: state.setCitizenYields, setLastTributeEvent: state.setLastTributeEvent, setLastConquestBreakdown: state.setLastConquestBreakdown, setLastFundFlow: state.setLastFundFlow, setSelectedHexId: state.setSelectedHexId, setSeasonStart: state.setSeasonStart, initialGridRef: refs.initialGridRef, gridRef: refs.gridRef, nationsRef: refs.nationsRef, applySuperpowers, logTx, showToast });
  const recordFundFlow = useRecordFundFlow(state.setLastFundFlow);
  const prependOnChainFundFlow = usePrependOnChainFundFlow(state.setLastFundFlow);

  const executeConquest = useExecuteConquest({ gridRef: refs.gridRef, nationsRef: refs.nationsRef, seasonProgressRef, tileVisualRef: refs.tileVisualRef, totalTxRef: refs.totalTxRef, setWallet: state.setWallet, setGrid: state.setGrid, setLastConquestBreakdown: state.setLastConquestBreakdown, applySuperpowers, logTx, processImperialTribute, showToast, addToProtocol, getCitizensOfNation, recordFundFlow });
  const initGrid = useInitGrid({ gridReadyRef: refs.gridReadyRef, initialGridRef: refs.initialGridRef, botsRef: refs.botsRef, setGridReady: state.setGridReady, setNations: state.setNations, setGrid: state.setGrid, setPlayableRegionIds: state.setPlayableRegionIds, applySuperpowers, syncAllTileVisuals });
  const pledgeNation = usePledgeNation({ myNationRef: refs.myNationRef, setMyNation: state.setMyNation, setMyNationColor: state.setMyNationColor, setWallet: state.setWallet, logTx, showToast, spawnCoCitizens });
  const switchNation = useSwitchNation({ wallet: state.wallet, myNationRef: refs.myNationRef, setMyNation: state.setMyNation, setMyNationColor: state.setMyNationColor, setWallet: state.setWallet, setCitizenYields: state.setCitizenYields, logTx, showToast, spawnCoCitizens, addToProtocol });
  const registerChainHandlers = useRegisterChainHandlers(refs.chainHandlersRef);
  const applyChainSnapshots = useApplyChainSnapshots({ liveSessionActiveRef: refs.liveSessionActiveRef, nationsRef: refs.nationsRef, gridRef: refs.gridRef, settledIsosRef: refs.settledIsosRef, myNationRef: refs.myNationRef, myNationColorRef: refs.myNationColorRef, setGrid: state.setGrid, applySuperpowers, syncAllTileVisuals, logTx, showToast, recordFundFlow });
  const recordChainConquestEconomics = useRecordChainConquestEconomics({ gridRef: refs.gridRef, nationsRef: refs.nationsRef, myNationRef: refs.myNationRef, setWallet: state.setWallet, setLastConquestBreakdown: state.setLastConquestBreakdown, addToProtocol, applySuperpowers, getCitizensOfNation, logTx, processImperialTribute, recordFundFlow, showToast });
  const applyLocalChainConquest = useApplyLocalChainConquest({ gridRef: refs.gridRef, nationsRef: refs.nationsRef, myNationColorRef: refs.myNationColorRef, setGrid: state.setGrid, applySuperpowers, syncAllTileVisuals });
  const applyServerTile = useApplyServerTile({ gridRef: refs.gridRef, nationsRef: refs.nationsRef, myServerIdRef: refs.myServerIdRef, tileVisualRef: refs.tileVisualRef, setGrid: state.setGrid, applySuperpowers });
  const applyServerBoard = useApplyServerBoard(applyServerTile);
  const applySettledBoard = useApplySettledBoard({ gridRef: refs.gridRef, nationsRef: refs.nationsRef, settledIsosRef: refs.settledIsosRef, setGrid: state.setGrid, applySuperpowers, syncAllTileVisuals, logTx });
  const endLiveSession = useEndLiveSession({ gameSocketRef: refs.gameSocketRef, myServerIdRef: refs.myServerIdRef, liveSessionActiveRef: refs.liveSessionActiveRef, setLiveSessionActive: state.setLiveSessionActive, setLivePlayers: state.setLivePlayers });
  const settleGame = useSettleGame(refs.gameSocketRef);
  const startLiveSession = useStartLiveSession({ gameSocketRef: refs.gameSocketRef, myServerIdRef: refs.myServerIdRef, liveSessionActiveRef: refs.liveSessionActiveRef, initialGridRef: refs.initialGridRef, gridRef: refs.gridRef, nationsRef: refs.nationsRef, setIsSimulating: state.setIsSimulating, setSettlementTx: state.setSettlementTx, setGrid: state.setGrid, setLivePlayers: state.setLivePlayers, setLiveSessionActive: state.setLiveSessionActive, applySuperpowers, applyServerBoard, applyServerTile, showToast });
  const selectTerritory = useSelectTerritory(refs.gridRef, state.setSelectedHexId);
  const userConquerTile = useUserConquerTile({ selectedHexId: state.selectedHexId, isSimulating: state.isSimulating, wallet: state.wallet, myNationRef: refs.myNationRef, gridRef: refs.gridRef, liveSessionActiveRef: refs.liveSessionActiveRef, gameSocketRef: refs.gameSocketRef, chainHandlersRef: refs.chainHandlersRef, setChainPending: state.setChainPending, getConquestCost, executeConquest, applyLocalChainConquest, showToast });
  const registerTerritoryOnChain = useRegisterTerritoryOnChain({ selectedHexId: state.selectedHexId, isSimulating: state.isSimulating, gridRef: refs.gridRef, chainHandlersRef: refs.chainHandlersRef, setChainPending: state.setChainPending, showToast });
  const toggleSimulation = useToggleSimulation(state.setIsSimulating, refs.chainHandlersRef, logTx);
  const registerTileVisualUpdate = useRegisterTileVisualUpdate(refs.tileVisualRef);

  useSeasonTickEffect(state.setSeasonTick);
  useSeasonEndEffect(seasonTimeRemaining, state.seasonTick, refs.initialGridRef, refs.seasonEndedRef, resetSeason);
  useIsSimulatingSyncEffect(state.isSimulating, refs.gridRef, refs.nationsRef, state.setGrid, applySuperpowers);
  useDemoBotEffect({ botsRef: refs.botsRef, gridRef: refs.gridRef, topSuperpowersRef: refs.topSuperpowersRef, myNationRef: refs.myNationRef, seasonProgressRef, playableRegionIds: state.playableRegionIds, executeConquest, isSimulating: state.isSimulating, liveSessionActive: state.liveSessionActive });
  useTpsEffect(refs.totalTxRef, state.setTps);

  return {
    state, seasonTimeRemaining, seasonProgress, ownedValue, hasPledged, citizenYieldRows,
    getListedPrice, getConquestCost, initGrid, pledgeNation, switchNation, selectTerritory,
    userConquerTile, registerTerritoryOnChain, registerChainHandlers, applyChainSnapshots,
    applyLocalChainConquest, recordChainConquestEconomics, prependOnChainFundFlow, recordFundFlow,
    showToast, logTx, toggleSimulation, registerTileVisualUpdate, syncAllTileVisuals,
    startLiveSession, endLiveSession, settleGame, applySettledBoard,
  };
}
